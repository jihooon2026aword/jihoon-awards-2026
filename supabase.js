
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://umqfhglmlkunthtuauio.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_6T-m1MmUqI-4xxNRBS5oNQ_9O8LKQjG";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
