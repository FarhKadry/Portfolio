import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hfgxiiizdeoadbsmlblu.supabase.co';
const supabaseKey = 'sb_publishable_XLci4mE0YFS38mxgTJsm2w_ZXVu91Si';

export const supabase = createClient(supabaseUrl, supabaseKey);