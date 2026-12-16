import { NextResponse } from "next/server";
import { getSupabaseAdmin, type LicenseRow } from "../../../../lib/supabase";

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

interface StatusCheckBody {
  licenseKey: string;
  machineId: string;
}

/**
 * GET /api/license/status
 * Checks license status and remaining machine slots WITHOUT burning a new machine slot.
 * Safe for repeated calls (offline-safe for already-activated machines).
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const licenseKey = searchParams.get("licenseKey")?.trim().toUpperCase() || "";
    const machineId = searchParams.get("machineId")?.trim() || "";

    if (!licenseKey || !machineId) {
      return NextResponse.json(
        { ok: false, error: "licenseKey and machineId are required." },
        { status: 400 }
      );
    }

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

    const machines = normalizeMachineList(data.machines);
    const maxMachines =
      typeof data.max_machines === "number" && data.max_machines > 0
        ? data.max_machines
        : 2;

    // Count used slots
    const usedSlots = machines.length;

    // Check if this specific machine is already activated (offline-safe: no slot consumption)
    const isAlreadyActivated = machines.includes(machineId);

    // Calculate remaining slots
    const remainingSlots = Math.max(0, maxMachines - usedSlots);

    return NextResponse.json({
      ok: true,
      status: data.status,
      isAlreadyActivated,
      usedSlots,
      maxMachines,
      remainingSlots,
      // Machine details for this specific ID
      machineDetails: isAlreadyActivated
        ? { position: machines.indexOf(machineId), activatedAt: new Date().toISOString() }
        : null,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected status check error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}