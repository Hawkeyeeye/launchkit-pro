import { createClient } from "@supabase/supabase-js";
import { getSupabaseStatus } from "./utils";

const env = import.meta.env;
export const supabaseStatus = getSupabaseStatus(env);

export const supabase = supabaseStatus.enabled
  ? createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY)
  : null;
