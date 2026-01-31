/*
  # Equipment & Maintenance Management System

  ## Overview
  Complete internal business automation solution for tracking equipment, maintenance schedules,
  and work orders. Includes automated scheduling and predictive maintenance capabilities.

  ## New Tables
  
  ### 1. `equipment`
  Stores all business equipment/assets with detailed information
  - `id` (uuid, primary key) - Unique equipment identifier
  - `name` (text) - Equipment name
  - `category` (text) - Equipment category (machinery, tools, vehicles, etc.)
  - `serial_number` (text) - Serial or asset number
  - `purchase_date` (date) - Date of purchase
  - `purchase_cost` (decimal) - Original cost
  - `location` (text) - Physical location
  - `status` (text) - Current status (operational, maintenance, repair, retired)
  - `manufacturer` (text) - Equipment manufacturer
  - `model` (text) - Equipment model
  - `warranty_expiry` (date) - Warranty expiration date
  - `last_maintenance_date` (timestamptz) - Last maintenance performed
  - `next_maintenance_date` (timestamptz) - Next scheduled maintenance
  - `maintenance_frequency_days` (integer) - Days between maintenance cycles
  - `notes` (text) - Additional notes
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### 2. `maintenance_records`
  Tracks all maintenance activities performed on equipment
  - `id` (uuid, primary key) - Unique maintenance record identifier
  - `equipment_id` (uuid, foreign key) - References equipment table
  - `maintenance_type` (text) - Type (preventive, corrective, inspection)
  - `description` (text) - Maintenance description
  - `performed_date` (timestamptz) - When maintenance was performed
  - `performed_by` (text) - Technician or person who performed maintenance
  - `cost` (decimal) - Cost of maintenance
  - `parts_replaced` (text) - Parts that were replaced
  - `hours_spent` (decimal) - Labor hours
  - `next_maintenance_due` (timestamptz) - Next maintenance date
  - `status` (text) - Status (completed, in-progress, scheduled)
  - `notes` (text) - Additional notes
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### 3. `work_orders`
  Manages repair and service requests for equipment
  - `id` (uuid, primary key) - Unique work order identifier
  - `equipment_id` (uuid, foreign key) - References equipment table
  - `title` (text) - Work order title
  - `description` (text) - Detailed description of issue/work
  - `priority` (text) - Priority level (low, medium, high, critical)
  - `status` (text) - Status (open, in-progress, completed, cancelled)
  - `reported_by` (text) - Person who reported the issue
  - `assigned_to` (text) - Technician assigned
  - `reported_date` (timestamptz) - When issue was reported
  - `started_date` (timestamptz) - When work started
  - `completed_date` (timestamptz) - When work was completed
  - `estimated_cost` (decimal) - Estimated cost
  - `actual_cost` (decimal) - Actual cost
  - `resolution_notes` (text) - How issue was resolved
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Policies allow authenticated users to perform all operations
  - In production, these should be restricted based on user roles

  ## Indexes
  - Created on foreign keys and frequently queried fields for performance

  ## Important Notes
  - All tables use UUIDs for primary keys
  - Timestamps track record creation and updates
  - Status fields use text to allow flexible status values
  - Maintenance frequency automation can calculate next maintenance dates
  - Work orders track full lifecycle from creation to completion
*/

-- Create equipment table
CREATE TABLE IF NOT EXISTS equipment (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  serial_number text,
  purchase_date date,
  purchase_cost decimal(10,2) DEFAULT 0,
  location text,
  status text DEFAULT 'operational' CHECK (status IN ('operational', 'maintenance', 'repair', 'retired')),
  manufacturer text,
  model text,
  warranty_expiry date,
  last_maintenance_date timestamptz,
  next_maintenance_date timestamptz,
  maintenance_frequency_days integer DEFAULT 30,
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create maintenance_records table
CREATE TABLE IF NOT EXISTS maintenance_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id uuid NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
  maintenance_type text NOT NULL CHECK (maintenance_type IN ('preventive', 'corrective', 'inspection', 'calibration')),
  description text NOT NULL,
  performed_date timestamptz DEFAULT now(),
  performed_by text NOT NULL,
  cost decimal(10,2) DEFAULT 0,
  parts_replaced text,
  hours_spent decimal(5,2) DEFAULT 0,
  next_maintenance_due timestamptz,
  status text DEFAULT 'completed' CHECK (status IN ('scheduled', 'in-progress', 'completed', 'cancelled')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create work_orders table
CREATE TABLE IF NOT EXISTS work_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipment_id uuid NOT NULL REFERENCES equipment(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  status text DEFAULT 'open' CHECK (status IN ('open', 'in-progress', 'completed', 'cancelled')),
  reported_by text NOT NULL,
  assigned_to text,
  reported_date timestamptz DEFAULT now(),
  started_date timestamptz,
  completed_date timestamptz,
  estimated_cost decimal(10,2) DEFAULT 0,
  actual_cost decimal(10,2) DEFAULT 0,
  resolution_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_maintenance_equipment ON maintenance_records(equipment_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_date ON maintenance_records(performed_date);
CREATE INDEX IF NOT EXISTS idx_workorders_equipment ON work_orders(equipment_id);
CREATE INDEX IF NOT EXISTS idx_workorders_status ON work_orders(status);
CREATE INDEX IF NOT EXISTS idx_workorders_priority ON work_orders(priority);
CREATE INDEX IF NOT EXISTS idx_equipment_status ON equipment(status);
CREATE INDEX IF NOT EXISTS idx_equipment_next_maintenance ON equipment(next_maintenance_date);

-- Enable Row Level Security
ALTER TABLE equipment ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_orders ENABLE ROW LEVEL SECURITY;

-- RLS Policies for equipment
CREATE POLICY "Allow authenticated users to view equipment"
  ON equipment FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to create equipment"
  ON equipment FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update equipment"
  ON equipment FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete equipment"
  ON equipment FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for maintenance_records
CREATE POLICY "Allow authenticated users to view maintenance records"
  ON maintenance_records FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to create maintenance records"
  ON maintenance_records FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update maintenance records"
  ON maintenance_records FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete maintenance records"
  ON maintenance_records FOR DELETE
  TO authenticated
  USING (true);

-- RLS Policies for work_orders
CREATE POLICY "Allow authenticated users to view work orders"
  ON work_orders FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Allow authenticated users to create work orders"
  ON work_orders FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to update work orders"
  ON work_orders FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated users to delete work orders"
  ON work_orders FOR DELETE
  TO authenticated
  USING (true);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers to automatically update updated_at
CREATE TRIGGER update_equipment_updated_at
  BEFORE UPDATE ON equipment
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_maintenance_records_updated_at
  BEFORE UPDATE ON maintenance_records
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_work_orders_updated_at
  BEFORE UPDATE ON work_orders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Function to auto-calculate next maintenance date
CREATE OR REPLACE FUNCTION calculate_next_maintenance()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.last_maintenance_date IS NOT NULL AND NEW.maintenance_frequency_days IS NOT NULL THEN
    NEW.next_maintenance_date = NEW.last_maintenance_date + (NEW.maintenance_frequency_days || ' days')::interval;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to calculate next maintenance date
CREATE TRIGGER auto_calculate_next_maintenance
  BEFORE INSERT OR UPDATE ON equipment
  FOR EACH ROW
  EXECUTE FUNCTION calculate_next_maintenance();

-- Insert sample data for demonstration
INSERT INTO equipment (name, category, serial_number, purchase_date, purchase_cost, location, status, manufacturer, model, maintenance_frequency_days, last_maintenance_date)
VALUES
  ('CNC Machine #1', 'machinery', 'CNC-2023-001', '2023-01-15', 45000.00, 'Workshop Floor A', 'operational', 'Haas Automation', 'VF-2', 90, '2024-12-01'),
  ('Forklift Toyota', 'vehicles', 'FL-2022-045', '2022-06-20', 28000.00, 'Warehouse', 'operational', 'Toyota', '8FBE20U', 60, '2025-01-15'),
  ('Air Compressor', 'tools', 'AC-2021-089', '2021-03-10', 3500.00, 'Workshop Floor B', 'maintenance', 'Atlas Copco', 'GA22', 30, '2025-01-20'),
  ('Welding Machine', 'tools', 'WM-2023-012', '2023-08-05', 2800.00, 'Workshop Floor A', 'operational', 'Lincoln Electric', 'Power MIG 256', 45, '2025-01-10'),
  ('Delivery Van', 'vehicles', 'VAN-2020-003', '2020-11-12', 32000.00, 'Parking Lot', 'repair', 'Ford', 'Transit 250', 90, '2024-11-30')
ON CONFLICT DO NOTHING;

-- Insert sample maintenance records
INSERT INTO maintenance_records (equipment_id, maintenance_type, description, performed_by, cost, hours_spent, status)
SELECT 
  id,
  'preventive',
  'Regular maintenance check and oil change',
  'John Smith',
  150.00,
  2.5,
  'completed'
FROM equipment
WHERE serial_number = 'CNC-2023-001'
ON CONFLICT DO NOTHING;

-- Insert sample work orders
INSERT INTO work_orders (equipment_id, title, description, priority, status, reported_by, assigned_to)
SELECT 
  id,
  'Hydraulic leak repair',
  'Forklift showing signs of hydraulic fluid leak near the lift mechanism',
  'high',
  'open',
  'Sarah Johnson',
  'Mike Davis'
FROM equipment
WHERE serial_number = 'FL-2022-045'
ON CONFLICT DO NOTHING;

INSERT INTO work_orders (equipment_id, title, description, priority, status, reported_by, assigned_to, started_date)
SELECT 
  id,
  'Engine diagnostics',
  'Delivery van engine making unusual noise, needs immediate inspection',
  'critical',
  'in-progress',
  'David Lee',
  'Mike Davis',
  now()
FROM equipment
WHERE serial_number = 'VAN-2020-003'
ON CONFLICT DO NOTHING;