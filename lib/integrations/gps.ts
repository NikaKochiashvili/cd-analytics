import type { SupabaseClient } from "@supabase/supabase-js";

export type GpsProviderOption = 'gps.ge' | 'wialon' | 'teltonika';

export interface DailyGpsRecord {
  vehiclePlate: string;
  date: string;
  distanceKm: number;
  durationMin?: number;
}

export class GpsClient {
  private token: string;
  private provider: GpsProviderOption;
  private companyId: string;
  private supabase: SupabaseClient<any>;

  constructor(provider: GpsProviderOption, token: string, companyId: string, supabase: SupabaseClient<any>) {
    this.provider = provider;
    this.token = token;
    this.companyId = companyId;
    this.supabase = supabase;
  }

  /**
   * Fetches daily vehicle aggregates (distance traveled)
   */
  async fetchDailyDistances(date: string): Promise<DailyGpsRecord[]> {
    console.log(`[GPS] Fetching data from ${this.provider} for date ${date}...`);
    
    // Abstracting different provider APIs into one standard method
    switch (this.provider) {
      case 'wialon':
        return this.fetchFromWialon(date);
      case 'gps.ge':
      default:
        // TODO: Implement real GPS.ge HTTP requests using this.token
        return [
          { vehiclePlate: "AA-123-BB", date, distanceKm: 145 },
          { vehiclePlate: "CC-987-DD", date, distanceKm: 89 }
        ];
    }
  }

  private async fetchFromWialon(date: string): Promise<DailyGpsRecord[]> {
    // Placeholder for Wialon Remote API calls
    return [];
  }

  /**
   * Synchronizes normalized tracker data into the Supabase gps_records table
   */
  async syncToDb(records: DailyGpsRecord[]) {
    const { error } = await this.supabase
      .from('gps_records')
      .upsert(
        records.map(r => ({
          company_id: this.companyId,
          vehicle_plate: r.vehiclePlate,
          date: r.date,
          distance_km: r.distanceKm,
          duration_min: r.durationMin
        })),
        { onConflict: 'company_id, vehicle_plate, date' }
      );

    if (error) {
      console.error("[GPS] Sync error:", error);
      return { success: false, error };
    }

    return { success: true, count: records.length };
  }
}
