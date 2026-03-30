import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Only initialize if keys are present to avoid crashing the app on startup
export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

/**
 * Database Schema Suggestion (Run this in Supabase SQL Editor):
 * 
 * -- 1. Create the appointments table
 * create table appointments (
 *   id uuid default gen_random_uuid() primary key,
 *   created_at timestamp with time zone default timezone('utc'::text, now()) not null,
 *   patient_name text not null,
 *   patient_phone text not null,
 *   doctor_name text not null,
 *   appointment_date date not null,
 *   appointment_time text not null,
 *   status text default 'booked'
 * );
 * 
 * -- 2. Enable Row Level Security (RLS)
 * alter table appointments enable row level security;
 * 
 * -- 3. Create a policy to allow anyone to insert (for booking)
 * create policy "Anyone can book an appointment" 
 * on appointments for insert 
 * with check (true);
 * 
 * -- 4. Create a policy to allow anyone to read (to see booked slots)
 * create policy "Anyone can view appointments" 
 * on appointments for select 
 * using (true);
 */
