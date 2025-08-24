import { createClient } from '@supabase/supabase-js'

const URL = 'https://elwsikvzxoeoskrqtcmn.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVsd3Npa3Z6eG9lb3NrcnF0Y21uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTIyNTgyMzUsImV4cCI6MjA2NzgzNDIzNX0.t4HrY5EtCbTtKMjt-4E1mEgDjV7SNjmvyTCdmH7-suI';
export const supabase = createClient(URL, API_KEY);
