import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import OverviewClient from "./client";

// The mock data used if the DB is empty (i.e. Rs.ge is not connected yet)
const MOCK_REVENUE = [
  { month: "Jan", current: 85000, previous: 72000 },
  { month: "Feb", current: 92000, previous: 78000 },
  { month: "Mar", current: 98000, previous: 85000 },
  { month: "Apr", current: 105000, previous: 90000 },
  { month: "May", current: 112000, previous: 95000 },
  { month: "Jun", current: 125000, previous: 102000 },
];

const MOCK_TOP_CLIENTS = [
  { name: "Carrefour Georgia", amount: 45000 },
  { name: "Nikora Supermarket", amount: 38000 },
  { name: "Spar", amount: 32000 },
  { name: "Ori Nabiji", amount: 28000 },
  { name: "Magniti", amount: 25000 },
];

export default async function OverviewDashboard() {
  const supabase = await createClient();
  
  // 1. Get authenticated user
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 2. Lookup their associated company_id
  const { data: profile } = await supabase
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (!profile?.company_id) {
    // If user exists in Supabase Auth but doesn't have an app profile yet,
    // fall back to mock data instead of logging them out (prevents login loops).
    const payload = {
      revenueData: MOCK_REVENUE,
      topClients: MOCK_TOP_CLIENTS,
      kpis: {
        sales: { value: 124500, trend: 12.4, sparkline: [45, 52, 49, 60, 55, 70, 85] },
        orders: { value: 47, trend: 5.2, sparkline: [30, 32, 28, 35, 40, 42, 47] },
        users: { value: 123, trend: -2.4, sparkline: [130, 128, 125, 126, 122, 124, 123] },
        costs: { value: 38200, trend: -8.1, sparkline: [420, 410, 395, 405, 390, 385, 382] },
      },
      isMockData: true,
    };

    return <OverviewClient data={payload} />;
  }

  // 3. Fetch Real Data from Supabase
  // For the MVP, we check if they have invoices. 
  // If count is 0, we serve the mock data so the dashboard doesn't look broken.
  const { count } = await supabase
    .from('invoices')
    .select('*', { count: 'exact', head: true })
    .eq('company_id', profile.company_id);

  const isMockData = count === 0 || count === null;

  // If we have real data, we would compute the aggregates here:
  let kpis;
  let revenueData;
  let topClients;

  if (isMockData) {
    revenueData = MOCK_REVENUE;
    topClients = MOCK_TOP_CLIENTS;
    kpis = {
      sales: { value: 124500, trend: 12.4, sparkline: [45, 52, 49, 60, 55, 70, 85] },
      orders: { value: 47, trend: 5.2, sparkline: [30, 32, 28, 35, 40, 42, 47] },
      users: { value: 123, trend: -2.4, sparkline: [130, 128, 125, 126, 122, 124, 123] },
      costs: { value: 38200, trend: -8.1, sparkline: [420, 410, 395, 405, 390, 385, 382] },
    };
  } else {
    // REAL DATA COMPUTATION (We pull all invoices and reduce)
    const { data: invoices } = await supabase
      .from('invoices')
      .select('total_gel, client_name, date')
      .eq('company_id', profile.company_id);

    // Naive aggregation for MVP (in production use Supabase RPC or Views)
    const totalSales = invoices?.reduce((sum, inv) => sum + (inv.total_gel || 0), 0) || 0;
    const uniqueClients = new Set(invoices?.map(i => i.client_name)).size;
    
    // Group by top clients
    const clientMap: Record<string, number> = {};
    invoices?.forEach(inv => {
      if (inv.client_name) {
        clientMap[inv.client_name] = (clientMap[inv.client_name] || 0) + (inv.total_gel || 0);
      }
    });
    
    topClients = Object.entries(clientMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, amount]) => ({ name, amount }));

    revenueData = MOCK_REVENUE; // Keeping history mock for now unless we have 12 months of live data

    kpis = {
      sales: { value: totalSales, trend: 0, sparkline: [totalSales * 0.8, totalSales * 0.9, totalSales] },
      orders: { value: invoices?.length || 0, trend: 0, sparkline: [0, 0, invoices?.length || 0] },
      users: { value: uniqueClients, trend: 0, sparkline: [0, 0, uniqueClients] },
      costs: { value: 0, trend: 0, sparkline: [0, 0, 0] }, // Would pull from HR/Fuel DB
    };
  }

  const payload = {
    revenueData,
    topClients,
    kpis,
    isMockData,
  };

  return <OverviewClient data={payload} />;
}
