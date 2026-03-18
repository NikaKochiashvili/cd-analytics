-- ============================================================
-- CP Analytics — Demo Data Seed Script (V2 - Corrected)
-- ============================================================
-- HOW TO USE:
-- 1. Go to your Supabase Dashboard → SQL Editor
-- 2. Run this ENTIRE script once on your project
-- 3. It creates one demo company and links it to your user
--
-- BEFORE RUNNING: Replace the placeholder UUID below with your
-- actual user ID from Authentication → Users in Supabase.
--
-- YOUR USER ID: (paste here) → 'YOUR_USER_UUID_HERE'
-- ============================================================

DO $$
DECLARE
  v_company_id uuid;
  v_user_id uuid := 'cbef85a8-8111-4eed-a19e-b43b8715bcfb'; -- <-- AUTOMATICALLY UPDATED FOR YOU
BEGIN

  -- ============================================================
  -- 1. Create the Demo Company
  -- ============================================================
  INSERT INTO companies (name, tax_id, plan, created_at)
  VALUES ('CP Analytics Demo', '123456789', 'professional', now())
  RETURNING id INTO v_company_id;

  RAISE NOTICE 'Created company: %', v_company_id;

  -- ============================================================
  -- 2. Create / Fix the User Profile
  -- If your profile is missing (broken registration), this will
  -- create it and link it to the demo company.
  -- ============================================================
  INSERT INTO users (id, company_id, email, full_name, role, created_at)
  VALUES (v_user_id, v_company_id, 'demo@cpanalytics.ge', 'Demo Admin', 'admin', now())
  ON CONFLICT (id) DO UPDATE
    SET company_id = EXCLUDED.company_id,
        role = 'admin',
        full_name = COALESCE(users.full_name, EXCLUDED.full_name);

  RAISE NOTICE 'User profile created/updated for: %', v_user_id;

  -- ============================================================
  -- 3. Seed Demo Invoices (Sales Data)
  -- ============================================================
  INSERT INTO invoices (company_id, rs_invoice_id, client_name, date, total_gel, status, type, created_at) VALUES
  -- January
  (v_company_id, 'INV-2024-001', 'Carrefour Georgia', '2024-01-05', 45200.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-002', 'Spar Georgia', '2024-01-12', 28400.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-003', 'Nikora Supermarket', '2024-01-18', 33100.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-004', 'Ori Nabiji', '2024-01-25', 18700.00, 'paid', 'sale', now()),
  -- February
  (v_company_id, 'INV-2024-005', 'Carrefour Georgia', '2024-02-03', 47800.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-006', 'Magniti', '2024-02-14', 22100.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-007', 'Nikora Supermarket', '2024-02-21', 35600.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-008', 'Spar Georgia', '2024-02-28', 19900.00, 'paid', 'sale', now()),
  -- March
  (v_company_id, 'INV-2024-009', 'Carrefour Georgia', '2024-03-04', 52300.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-010', 'Ori Nabiji', '2024-03-11', 24500.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-011', 'Nikora Supermarket', '2024-03-19', 38200.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-012', 'Smart', '2024-03-27', 15800.00, 'paid', 'sale', now()),
  -- April
  (v_company_id, 'INV-2024-013', 'Carrefour Georgia', '2024-04-02', 54100.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-014', 'Magniti', '2024-04-15', 28700.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-015', 'Spar Georgia', '2024-04-22', 31200.00, 'paid', 'sale', now()),
  -- May
  (v_company_id, 'INV-2024-016', 'Nikora Supermarket', '2024-05-06', 42100.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-017', 'Carrefour Georgia', '2024-05-14', 58900.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-018', 'Ori Nabiji', '2024-05-28', 27300.00, 'paid', 'sale', now()),
  -- June
  (v_company_id, 'INV-2024-019', 'Carrefour Georgia', '2024-06-03', 61500.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-020', 'Smart', '2024-06-17', 19200.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-021', 'Spar Georgia', '2024-06-24', 33400.00, 'paid', 'sale', now()),
  (v_company_id, 'INV-2024-022', 'Magniti', '2024-06-30', 24600.00, 'due', 'sale', now());

  RAISE NOTICE 'Seeded 22 demo invoices';

  -- ============================================================
  -- 4. Seed Demo Products
  -- ============================================================
  INSERT INTO products (company_id, code, name, category, unit, sell_price_gel, created_at) VALUES
  (v_company_id, 'OIL-SUN-1L', 'მზესუმზირის ზეთი 1L', 'სურსათი', 'ბოთლი', 4.20, now()),
  (v_company_id, 'OIL-SUN-5L', 'მზესუმზირის ზეთი 5L', 'სურსათი', 'კოლოფი', 18.50, now()),
  (v_company_id, 'OIL-OLV-1L', 'ზეითუნის ზეთი 1L', 'სურსათი', 'ბოთლი', 22.90, now()),
  (v_company_id, 'SGR-WH-1KG', 'შაქარი თეთრი 1კგ', 'სურსათი', 'პაკეტი', 3.10, now()),
  (v_company_id, 'SGR-WH-5KG', 'შაქარი თეთრი 5კგ', 'სურსათი', 'პაკეტი', 14.80, now()),
  (v_company_id, 'SALT-1KG', 'მარილი 1კგ', 'სურსათი', 'პაკეტი', 1.40, now()),
  (v_company_id, 'RICE-LNG-1KG', 'ბრინჯი გრძელი 1კგ', 'სურსათი', 'პაკეტი', 4.90, now()),
  (v_company_id, 'FLOUR-1KG', 'ფქვილი 1კგ', 'სურსათი', 'პაკეტი', 2.60, now()),
  (v_company_id, 'FLOUR-5KG', 'ფქვილი 5კგ', 'სურსათი', 'პაკეტი', 12.50, now()),
  (v_company_id, 'PASTA-500G', 'მაკარონი 500გ', 'სურსათი', 'პაკეტი', 3.20, now());

  RAISE NOTICE 'Seeded 10 demo products';

  RAISE NOTICE '=== SEED COMPLETE! You can now log in and see live data in the dashboards. ===';

END $$;
