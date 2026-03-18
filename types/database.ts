export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          name: string
          tax_id: string | null
          plan: string | null
          rs_api_key_enc: string | null
          gps_token_enc: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['companies']['Row'], 'id' | 'created_at'> & { id?: string, created_at?: string }
        Update: Partial<Database['public']['Tables']['companies']['Insert']>
        Relationships: []
      }
      users: {
        Row: {
          id: string
          company_id: string
          email: string
          full_name: string | null
          role: 'admin' | 'analyst' | 'viewer'
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'created_at'> & { created_at?: string }
        Update: Partial<Database['public']['Tables']['users']['Insert']>
        Relationships: []
      }
      products: {
        Row: {
          id: string
          company_id: string
          code: string
          name: string
          unit: string | null
          weight_kg: number | null
          box_units: number | null
          sell_price_gel: number | null
          category: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at'> & { id?: string, created_at?: string }
        Update: Partial<Database['public']['Tables']['products']['Insert']>
        Relationships: []
      }
      invoices: {
        Row: {
          id: string
          company_id: string
          rs_invoice_id: string
          type: 'sale' | 'transport' | null
          date: string
          client_name: string | null
          client_tax_id: string | null
          warehouse_id: string | null
          driver_id: string | null
          total_gel: number | null
          status: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['invoices']['Row'], 'id' | 'created_at'> & { id?: string, created_at?: string }
        Update: Partial<Database['public']['Tables']['invoices']['Insert']>
        Relationships: []
      }
      invoice_items: {
        Row: {
          id: string
          invoice_id: string
          product_id: string | null
          quantity: number
          unit_price: number
          total_gel: number
        }
        Insert: Omit<Database['public']['Tables']['invoice_items']['Row'], 'id'> & { id?: string }
        Update: Partial<Database['public']['Tables']['invoice_items']['Insert']>
        Relationships: []
      }
      gps_records: {
        Row: {
          id: string
          company_id: string
          vehicle_plate: string
          date: string
          distance_km: number
          start_point: string | null
          end_point: string | null
          duration_min: number | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['gps_records']['Row'], 'id' | 'created_at'> & { id?: string, created_at?: string }
        Update: Partial<Database['public']['Tables']['gps_records']['Insert']>
        Relationships: []
      }
      fuel_records: {
        Row: {
          id: string
          company_id: string
          vehicle_plate: string
          date: string
          liters: number
          price_gel: number
          station: string | null
          invoice_ref: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['fuel_records']['Row'], 'id' | 'created_at'> & { id?: string, created_at?: string }
        Update: Partial<Database['public']['Tables']['fuel_records']['Insert']>
        Relationships: []
      }
      hr_records: {
        Row: {
          id: string
          company_id: string
          employee_name: string
          vehicle_plate: string | null
          month: string
          salary_gel: number
          bonus_gel: number | null
          position: string | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['hr_records']['Row'], 'id' | 'created_at'> & { id?: string, created_at?: string, bonus_gel?: number }
        Update: Partial<Database['public']['Tables']['hr_records']['Insert']>
        Relationships: []
      }
      stock_snapshots: {
        Row: {
          id: string
          company_id: string
          warehouse_id: string
          product_id: string
          date: string
          quantity: number
          lifecycle_days: number | null
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['stock_snapshots']['Row'], 'id' | 'created_at'> & { id?: string, created_at?: string }
        Update: Partial<Database['public']['Tables']['stock_snapshots']['Insert']>
        Relationships: []
      }
      dist_report_cache: {
        Row: {
          id: string
          company_id: string
          vehicle_plate: string
          month: string
          distance_km: number | null
          fuel_liters: number | null
          fuel_gel: number | null
          salary_gel: number | null
          total_cost: number | null
          boxes: number | null
          orders: number | null
          unique_clients: number | null
          cost_per_box: number | null
          computed_at: string
        }
        Insert: Omit<Database['public']['Tables']['dist_report_cache']['Row'], 'id' | 'computed_at'> & { id?: string, computed_at?: string }
        Update: Partial<Database['public']['Tables']['dist_report_cache']['Insert']>
        Relationships: []
      }
      stock_cache: {
        Row: {
          id: string
          company_id: string
          product_id: string
          warehouse_id: string
          current_qty: number | null
          daily_avg_sales: number | null
          lifecycle_days: number | null
          status: 'ok' | 'warning' | 'critical' | null
          computed_at: string
        }
        Insert: Omit<Database['public']['Tables']['stock_cache']['Row'], 'id' | 'computed_at'> & { id?: string, computed_at?: string }
        Update: Partial<Database['public']['Tables']['stock_cache']['Insert']>
        Relationships: []
      }
    }
  }
}
