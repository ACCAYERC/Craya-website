import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "../../../../lib/supabase";

const TOTAL_SLOTS = 25;
const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=30, stale-while-revalidate=60",
};

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { count, error } = await supabase
      .from("licenses")
      .select("id", { count: "exact", head: true });

    if (error) {
      return NextResponse.json(
        {
          ok: true,
          total: TOTAL_SLOTS,
          claimed: 0,
          remaining: TOTAL_SLOTS,
        },
        { headers: CACHE_HEADERS }
      );
    }

    const claimed = Math.min(TOTAL_SLOTS, Math.max(0, count ?? 0));
    return NextResponse.json(
      {
        ok: true,
        total: TOTAL_SLOTS,
        claimed,
        remaining: Math.max(0, TOTAL_SLOTS - claimed),
      },
      { headers: CACHE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      {
        ok: true,
        total: TOTAL_SLOTS,
        claimed: 0,
        remaining: TOTAL_SLOTS,
      },
      { headers: CACHE_HEADERS }
    );
  }
}
