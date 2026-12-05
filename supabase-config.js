// Conexión del álbum Alma Jasmine con Supabase

const SUPABASE_URL = 'https://sajatekpxrmoqvloyowg.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_EQc6x5jQ5VYYih1Uoky9zg_jLM2KyAp';

window.albumSupabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
