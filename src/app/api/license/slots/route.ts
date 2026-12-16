import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase";

const TOTAL_SLOTS = 25;

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { count, error } = await supabase
      .from("licenses")
      .select("id", { count: "exact", head: true });

    if (error) {
      return NextResponse.json({
        ok: true,
        total: TOTAL_SLOTS,
        claimed: 0,
        remaining: TOTAL_SLOTS,
      });
    }

    const claimed = Math.min(TOTAL_SLOTS, Math.max(0, count ?? 0));
    return NextResponse.json({
      ok: true,
      total: TOTAL_SLOTS,
      claimed,
      remaining: Math.max(0, TOTAL_SLOTS - claimed),
    });
  } catch {
    return NextResponse.json({
      ok: true,
      total: TOTAL_SLOTS,
      claimed: 0,
      remaining: TOTAL_SLOTS,
    });
  }
}
