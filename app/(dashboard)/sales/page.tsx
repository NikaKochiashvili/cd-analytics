import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import SalesClient from "./client";

const MOCK_SALES_DATA = [
  { product: "CP Premium Widget", sku: "CP-001", volume: 1450, value: 45000, clients: 120, trend: 12.5 },
  { product: "Standard Box", sku: "CP-002", volume: 3200, value: 38000, clients: 156, trend: 5.2 },
  { product: "Bulk Pack", sku: "CP-003", volume: 550, value: 25000, clients: 45, trend: -2.1 },
  { product: "Specialty Item X", sku: "CP-004", volume: 120, value: 12000, clients: 12, trend: 18.0 },
];

export default async function SalesReport() {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (!profile?.company_id) {
    return <SalesClient data={MOCK_SALES_DATA} isMockData={true} />;
  }

  // Check if there are any invoices
  const { count } = await supabase
    .from('invoices')
    .select('*', { count: 'exact', head: true })
    .eq('company_id', profile.company_id);

  const isMockData = !count || count === 0;

  let reportData;
  if (isMockData) {
    reportData = MOCK_SALES_DATA;
  } else {
    // In production, this complex aggregation should be a Supabase DB View or RPC function
    // For MVP, if data exists we do a raw query:
    const { data: items } = await supabase
      .from('invoice_items')
      .select('*, invoices!inner(company_id, client_name), products(name, code)')
      .eq('invoices.company_id', profile.company_id);

    // Grouping logic in memory
    const grouped: Record<string, any> = {};
    items?.forEach((item: any) => {
      const code = item.products?.code || 'UNKNOWN';
      const name = item.products?.name || 'Unknown Product';
      const client = item.invoices?.client_name;

      if (!grouped[code]) {
        grouped[code] = { product: name, sku: code, volume: 0, value: 0, clients: new Set(), trend: 0 };
      }

      grouped[code].volume += item.quantity;
      grouped[code].value += item.total_gel;
      if (client) grouped[code].clients.add(client);
    });

    reportData = Object.values(grouped).map(g => ({
      ...g,
      clients: g.clients.size
    })).sort((a, b) => b.value - a.value);
  }

  return <SalesClient data={reportData} isMockData={isMockData} />;
}
