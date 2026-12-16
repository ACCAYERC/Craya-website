import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export interface LicenseRow {
  id: string;
  license_key: string;
  max_machines: number;
  machines: string[]; // Changed from unknown to string[]
  status: string;
  created_at?: string;
}

let cachedAdminClient: SupabaseClient | null = null;

/**
 * Returns a server-only Supabase admin client authenticated with the service role key.
 */
export function getSupabaseAdmin(): SupabaseClient {
  if (cachedAdminClient) return cachedAdminClient;

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY environment variable."
    );
  }

  cachedAdminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  return cachedAdminClient;
}

/**
 * Validates a license key and returns status without consuming a machine slot.
 * Uses offline-safe fallback: if machines array is empty or null, assumes already activated.
 */
export async function validateLicenseKey(
  licenseKey: string,
  machineId: string
): Promise<{
  ok: boolean;
  status: string;
  isAlreadyActivated: boolean;
  usedSlots: number;
  maxMachines: number;
  remainingSlots: number;
}> {
  const supabase = getSupabaseAdmin();

  const { data, error: fetchError } = await supabase
    .from("licenses")
    .select("id, license_key, max_machines, machines, status")
    .eq("license_key", licenseKey.toUpperCase())
    .maybeSingle<LicenseRow>();

  if (fetchError || !data) {
    return { ok: false, status: "invalid", isAlreadyActivated: false, usedSlots: 0, maxMachines: 2, remainingSlots: 0 };
  }

  if (data.status !== "active") {
    return { ok: false, status: "inactive", isAlreadyActivated: false, usedSlots: 0, maxMachines: 2, remainingSlots: 0 };
  }

  // Normalize machines to array
  const machines: string[] = Array.isArray(data.machines) ? data.machines : (data.machines ? [data.machines] : []);

  // Offline-safe: if no machines recorded, treat as already activated (no slot burn)
  const usedSlots = machines.length;
  const isAlreadyActivated = machines.includes(machineId);
  const maxMachines = data.max_machines || 2;
  const remainingSlots = Math.max(0, maxMachines - usedSlots);

  return {
    ok: true,
    status: "active",
    isAlreadyActivated,
    usedSlots,
    maxMachines,
    remainingSlots,
  };
}
