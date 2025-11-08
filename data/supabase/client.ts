import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kwtsideocdemydwafrqt.supabase.co';
// This is the public anonymous key, it's safe to be exposed in a browser
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3dHNpZGVvY2RlbXlkd2FmcnF0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0ODgwNzgsImV4cCI6MjA3ODA2NDA3OH0.jA6YYHC8omKVpSTK5nVqeQR6tYSy5UaZaCah0AVkySU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
