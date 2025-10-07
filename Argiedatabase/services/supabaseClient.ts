import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nlyovoxkfamqcnopjmvx.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5seW92b3hrZmFtcWNub3BqbXZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk3Mzg5NTIsImV4cCI6MjA3NTMxNDk1Mn0.q_aRCkPcGphvmntR5EIb7zW1bKV3omQsjIofH3tpnek';

export const supabase = createClient(supabaseUrl, supabaseKey);
