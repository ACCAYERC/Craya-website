import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateLicenseKey(): string {
  const chars = "0123456789ABCDEF";
  const generateSegment = (): string => {
    let segment = "";
    for (let i = 0; i < 4; i++) {
      segment += chars[Math.floor(Math.random() * chars.length)];
    }
    return segment;
  };
  return `CRYA-${generateSegment()}-${generateSegment()}-${generateSegment()}`;
}

async function isKeyUnique(
  supabase: ReturnType<typeof getSupabaseAdmin>,
  key: string
): Promise<boolean> {
  const { data } = await supabase
    .from("licenses")
    .select("license_key")
    .eq("license_key", key)
    .limit(1);
  return !data || data.length === 0;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      name?: unknown;
      email?: unknown;
      acceptedTerms?: unknown;
    } | null;

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const acceptedTerms = body?.acceptedTerms === true;

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!acceptedTerms) {
      return NextResponse.json(
        {
          ok: false,
          error: "You must accept the Terms & Conditions before continuing.",
        },
        { status: 400 }
      );
    }

    const supabase = getSupabaseAdmin();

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

    // Attempt to save buyer details when those columns exist; fall back cleanly if not yet migrated.
    let { error } = await supabase
      .from("licenses")
      .insert({
        license_key: licenseKey,
        max_machines: 2,
        machines: [],
        status: "active",
        customer_name: name,
        customer_email: email,
      })
      .select();

    if (
      error &&
      (error.code === "42703" ||
        error.code === "PGRST204" ||
        error.message.includes("customer_name") ||
        error.message.includes("customer_email"))
    ) {
      const fallback = await supabase
        .from("licenses")
        .insert({
          license_key: licenseKey,
          max_machines: 2,
          machines: [],
          status: "active",
        })
        .select();
      error = fallback.error;
    }

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { ok: false, error: "Failed to create license key." },
        { status: 500 }
      );
    }

    const params = new URLSearchParams({
      key: licenseKey,
      name,
      email,
    });
    const successUrl = `/success?${params.toString()}`;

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
