import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://tpvgzhiohienrikcbykx.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwdmd6aGlvaGllbnJpa2NieWt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0MDQ3MTEsImV4cCI6MjA4NDk4MDcxMX0.F4H388H3yZ863g0EwuZr9Z4icAlp6P9yTN_-_XOyTc4";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
