/*
  # Create registrations table for Medico Expo 2026

  1. New Tables
    - `registrations`
      - `id` (uuid, primary key)
      - `full_name` (text, required)
      - `mobile_number` (text, required)
      - `city` (text, required)
      - `neet_status` (text, required)
      - `college_preference` (text, required)
      - `education_loan_required` (boolean, required)
      - `created_at` (timestamptz, default now)
  
  2. Security
    - Enable RLS on `registrations` table
    - Add policy for public insert access (registration form)
    - Add policy for authenticated admin read access
*/

CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile_number text NOT NULL,
  city text NOT NULL,
  neet_status text NOT NULL,
  college_preference text NOT NULL,
  education_loan_required boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit registration"
  ON registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view registrations"
  ON registrations
  FOR SELECT
  TO authenticated
  USING (true);