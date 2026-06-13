// supabase.js - Supabase Configuration
const SUPABASE_URL = 'https://fqozbkteupklrmkwjtmf.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxb3pia3RldXBrbHJta3dqdG1mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEzMzQ5NTMsImV4cCI6MjA5NjkxMDk1M30.mg9IJRoBmzkbx1VZQQB1hB9uP-z-ZCQVHgPpju-aC5A';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
