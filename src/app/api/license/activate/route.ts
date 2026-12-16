import { NextResponse } from "next/server";
import { getSupabaseAdmin, type LicenseRow } from "../../../../lib/supabase";

interface ActivateBody {
  licenseKey?: unknown;
  machineId?: unknown;
  license_key?: unknown;
  machine_id?: unknown;
}

function normalizeMachineList(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const item of raw) {
    if (typeof item === "string" && item.trim().length > 0) {
      out.push(item.trim());
    } else if (
      item &&
      typeof item === "object" &&
      "machineId" in item &&
      typeof (item as { machineId: unknown }).machineId === "string"
    ) {
      const id = (item as { machineId: string }).machineId.trim();
      if (id.length > 0) out.push(id);
    }
  }
  return out;
}

export async function POST(request: Request) {
  let body: ActivateBody;
  try {
    body = (await request.json()) as ActivateBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const rawKey = body.licenseKey ?? body.license_key;
  const rawMachine = body.machineId ?? body.machine_id;

  const licenseKey =
    typeof rawKey === "string" ? rawKey.trim().toUpperCase() : "";
  const machineId = typeof rawMachine === "string" ? rawMachine.trim() : "";

  if (!licenseKey || !machineId) {
    return NextResponse.json(
      {
        ok: false,
        error: "Both licenseKey and machineId are required.",
      },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseAdmin();

    const { data, error: fetchError } = await supabase
      .from("licenses")
      .select("id, license_key, max_machines, machines, status")
      .eq("license_key", licenseKey)
      .maybeSingle<LicenseRow>();

    if (fetchError) {
      return NextResponse.json(
        { ok: false, error: "Failed to verify license key." },
        { status: 500 }
      );
    }

    if (!data) {
      return NextResponse.json(
        { ok: false, error: "Invalid license key." },
        { status: 404 }
      );
    }

    if (data.status !== "active") {
      return NextResponse.json(
        { ok: false, error: "This license key is not active." },
        { status: 403 }
      );
    }

    const maxMachines =
      typeof data.max_machines === "number" && data.max_machines > 0
        ? data.max_machines
        : 2;

    const machines = normalizeMachineList(data.machines);

    // Same machine re-activating: allow without consuming an extra slot
    if (machines.includes(machineId)) {
      return NextResponse.json({
        ok: true,
        status: "already_activated",
        licenseKey: data.license_key,
        machineId,
        usedSlots: machines.length,
        maxMachines,
        remainingSlots: Math.max(0, maxMachines - machines.length),
      });
    }

    // Distinct machine when 2-PC limit is reached
    if (machines.length >= maxMachines) {
      return NextResponse.json(
        {
          ok: false,
          code: "MAX_MACHINES_REACHED",
          error: `Activation limit reached. This license key is already active on ${maxMachines} PCs.`,
          usedSlots: machines.length,
          maxMachines,
          remainingSlots: 0,
        },
        { status: 409 }
      );
    }

    const updatedMachines = [...machines, machineId];

    const { error: updateError } = await supabase
      .from("licenses")
      .update({ machines: updatedMachines })
      .eq("id", data.id)
      .eq("status", "active");

    if (updateError) {
      return NextResponse.json(
        { ok: false, error: "Failed to register machine activation." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      status: "activated",
      licenseKey: data.license_key,
      machineId,
      usedSlots: updatedMachines.length,
      maxMachines,
      remainingSlots: Math.max(0, maxMachines - updatedMachines.length),
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected activation error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
