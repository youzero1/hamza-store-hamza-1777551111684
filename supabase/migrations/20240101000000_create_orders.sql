-- Create orders table for storing Hamza Store orders
CREATE TABLE IF NOT EXISTS orders (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  stripe_payment_intent_id text NOT NULL,
  customer_email text NOT NULL,
  customer_name text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  subtotal numeric(10, 2) NOT NULL,
  shipping numeric(10, 2) NOT NULL DEFAULT 0,
  tax numeric(10, 2) NOT NULL DEFAULT 0,
  total numeric(10, 2) NOT NULL,
  status text NOT NULL DEFAULT 'completed',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (for the storefront to save orders)
CREATE POLICY "Allow anonymous insert" ON orders
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anonymous reads (optional: so users could look up orders)
CREATE POLICY "Allow anonymous read" ON orders
  FOR SELECT
  TO anon
  USING (true);
