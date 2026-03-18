-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Companies (Tenants)
create table public.companies (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  tax_id text,
  plan text default 'starter',
  rs_api_key_enc text,
  gps_token_enc text,
  created_at timestamp with time zone default now()
);

-- Users (RBAC)
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete cascade,
  email text not null,
  full_name text,
  role text not null check (role in ('admin', 'analyst', 'viewer')) default 'viewer',
  created_at timestamp with time zone default now()
);

-- Product master list
create table public.products (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  code text not null,
  name text not null,
  unit text,
  weight_kg numeric,
  box_units integer,
  sell_price_gel numeric,
  category text,
  created_at timestamp with time zone default now()
);

-- Invoices from Rs.ge
create table public.invoices (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  rs_invoice_id text not null,
  type text check (type in ('sale', 'transport')),
  date date not null,
  client_name text,
  client_tax_id text,
  warehouse_id text,
  driver_id text,
  total_gel numeric,
  status text,
  created_at timestamp with time zone default now()
);

-- Invoice line items
create table public.invoice_items (
  id uuid primary key default uuid_generate_v4(),
  invoice_id uuid not null references public.invoices(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  quantity numeric not null,
  unit_price numeric not null,
  total_gel numeric not null
);

-- GPS records
create table public.gps_records (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  vehicle_plate text not null,
  date date not null,
  distance_km numeric not null,
  start_point text,
  end_point text,
  duration_min integer,
  created_at timestamp with time zone default now()
);

-- Fuel card records
create table public.fuel_records (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  vehicle_plate text not null,
  date date not null,
  liters numeric not null,
  price_gel numeric not null,
  station text,
  invoice_ref text,
  created_at timestamp with time zone default now()
);

-- HR payroll records
create table public.hr_records (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  employee_name text not null,
  vehicle_plate text,
  month text not null, -- e.g. "2026-03"
  salary_gel numeric not null,
  bonus_gel numeric default 0,
  position text,
  created_at timestamp with time zone default now()
);

-- Warehouse/branch stock snapshots
create table public.stock_snapshots (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  warehouse_id text not null,
  product_id uuid not null references public.products(id) on delete cascade,
  date date not null,
  quantity integer not null,
  lifecycle_days numeric,
  created_at timestamp with time zone default now()
);

-- Cached distribution KPIs per vehicle per month
create table public.dist_report_cache (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  vehicle_plate text not null,
  month text not null,
  distance_km numeric,
  fuel_liters numeric,
  fuel_gel numeric,
  salary_gel numeric,
  total_cost numeric,
  boxes integer,
  orders integer,
  unique_clients integer,
  cost_per_box numeric,
  computed_at timestamp with time zone default now()
);

-- Cached sales KPIs per period
create table public.sales_report_cache (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  period text not null, -- 'overall', 'monthly', etc.
  total_revenue numeric,
  total_orders integer,
  avg_order_value numeric,
  top_product_id uuid references public.products(id) on delete set null,
  computed_at timestamp with time zone default now(),
  unique(company_id, period)
);

-- Stock lifecycle cache
create table public.stock_cache (
  id uuid primary key default uuid_generate_v4(),
  company_id uuid not null references public.companies(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  warehouse_id text not null,
  current_qty numeric,
  daily_avg_sales numeric,
  lifecycle_days numeric,
  status text check (status in ('ok', 'warning', 'critical')),
  computed_at timestamp with time zone default now(),
  unique(company_id, product_id, warehouse_id)
);

-- RLS (Row Level Security) - Basic template
alter table public.companies enable row level security;
alter table public.users enable row level security;
alter table public.products enable row level security;
alter table public.invoices enable row level security;
alter table public.invoice_items enable row level security;
alter table public.gps_records enable row level security;
alter table public.fuel_records enable row level security;
alter table public.hr_records enable row level security;
alter table public.stock_snapshots enable row level security;
alter table public.dist_report_cache enable row level security;
alter table public.sales_report_cache enable row level security;
alter table public.stock_cache enable row level security;

-- Example generic RLS policies (in production these would be tighter and use auth.jwt() -> 'company_id')
create policy "Users can read own company" on public.companies for select using (id = (select company_id from public.users where id = auth.uid()));
