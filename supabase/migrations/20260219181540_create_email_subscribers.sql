/*
  # Email Subscribers Table

  1. New Tables
    - `email_subscribers`
      - `id` (uuid, primary key) - Unique identifier for each subscriber
      - `email` (text, unique, not null) - Subscriber email address
      - `created_at` (timestamptz) - Timestamp when the subscription was created
      - `status` (text) - Subscription status (active, unsubscribed)
  
  2. Security
    - Enable RLS on `email_subscribers` table
    - Add policy for inserting new email subscriptions (public access for signup)
    - Add policy for authenticated admins to read all subscribers
  
  3. Notes
    - Email addresses are unique to prevent duplicate subscriptions
    - Default status is 'active'
    - Timestamps are automatically set to current time
*/

-- Create email_subscribers table
CREATE TABLE IF NOT EXISTS email_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  status text DEFAULT 'active' NOT NULL
);

-- Enable Row Level Security
ALTER TABLE email_subscribers ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert their email (for public signup)
CREATE POLICY "Anyone can subscribe with their email"
  ON email_subscribers
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to view subscribers (for admin dashboard)
CREATE POLICY "Authenticated users can view subscribers"
  ON email_subscribers
  FOR SELECT
  TO authenticated
  USING (true);
