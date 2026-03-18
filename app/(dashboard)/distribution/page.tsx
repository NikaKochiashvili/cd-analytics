import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import DistributionClient from "./client";

const MOCK_DIST_DATA = [
  { id: "1", plate: "AA-123-BB", km: 3450, fuelLiters: 410, fuelGel: 1210, salary: 1500, boxes: 3400, orders: 156, clients: 42 },
  { id: "2", plate: "CC-987-DD", km: 2800, fuelLiters: 320, fuelGel: 940,  salary: 1500, boxes: 2900, orders: 110, clients: 35 },
  { id: "3", plate: "EE-555-FF", km: 4100, fuelLiters: 500, fuelGel: 1475, salary: 1800, boxes: 4200, orders: 201, clients: 58 },
  { id: "4", plate: "GG-111-HH", km: 1200, fuelLiters: 150, fuelGel: 442,  salary: 1200, boxes: 1100, orders: 45,  clients: 15 },
  { id: "5", plate: "JJ-222-KK", km: 3100, fuelLiters: 380, fuelGel: 1120, salary: 1500, boxes: 3150, orders: 134, clients: 39 },
];

export default async function DistributionReport() {
  const supabase = await createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (!profile?.company_id) {
    return <DistributionClient data={MOCK_DIST_DATA} isMockData={true} />;
  }

  // Fetch real data from the analytical cache table
  // You would trigger a background job to rebuild this table nightly
  const { data: cacheRows, error } = await supabase
    .from('dist_report_cache')
    .select('*')
    .eq('company_id', profile.company_id);

  const isMockData = !cacheRows || cacheRows.length === 0;

  let reportData;
  if (isMockData) {
    reportData = MOCK_DIST_DATA;
  } else {
    reportData = cacheRows.map((row: any) => ({
      id: row.id,
      plate: row.vehicle_plate || 'Unknown',
      km: row.distance_km || 0,
      fuelLiters: row.fuel_liters || 0,
      fuelGel: row.fuel_gel || 0,
      salary: row.salary_gel || 0,
      boxes: row.boxes || 0,
      orders: row.orders || 0,
      clients: row.unique_clients || 0,
    }));
  }

  return <DistributionClient data={reportData} isMockData={isMockData} />;
}
