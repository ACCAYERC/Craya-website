import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase";

function generateLicenseKey(): string {
  // Generate CRYA-XXXX-XXXX-XXXX format with uppercase hex/alphanumeric segments
  const chars = "0123456789ABCDEF";
  const generateSegment = (): string => {
    let segment = "";
    for (let i = 0; i < 4; i++) {
      segment += chars[Math.floor(Math.random() * chars.length)];
    }
    return segment;
  };
  const key = `CRYA-${generateSegment()}-${generateSegment()}-${generateSegment()}`;
  return key;
}

// Simple uniqueness check - in production would use Supabase unique constraint
async function isKeyUnique(supabase: ReturnType<typeof getSupabaseAdmin>, key: string): Promise<boolean> {
  const { data } = await supabase
    .from("licenses")
    .select("license_key")
    .eq("license_key", key)
    .limit(1);
  return !data || data.length === 0;
}

export async function POST(request: Request) {
  try {
    const supabase = getSupabaseAdmin();

    // Generate a unique license key
    let licenseKey: string;
    let attempts = 0;
    const maxAttempts = 10;

    do {
      licenseKey = generateLicenseKey();
      attempts++;
    } while (!(await isKeyUnique(supabase, licenseKey)) && attempts < maxAttempts);

    if (attempts >= maxAttempts) {
      return NextResponse.json(
        { ok: false, error: "Failed to generate a unique license key." },
        { status: 500 }
      );
    }

    // Insert into Supabase with max_machines: 2, machines: [], status: "active"
    const { error } = await supabase
      .from("licenses")
      .insert({
        license_key: licenseKey,
        max_machines: 2,
        machines: [],
        status: "active",
      })
      .select();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to create license key." },
        { status: 500 }
      );
    }

    const successUrl = `/success?key=${licenseKey}`;

    return NextResponse.json({
      ok: true,
      licenseKey,
      maxMachines: 2,
      successUrl,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Unexpected license generation error.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}