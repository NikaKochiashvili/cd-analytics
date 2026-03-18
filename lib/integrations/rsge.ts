import type { SupabaseClient } from "@supabase/supabase-js";

interface RsgeInvoice {
  id: string;
  type: 'sale' | 'transport';
  date: string;
  clientName: string;
  clientTaxId: string;
  totalAmount: number;
  items: {
    productId: string;
    quantity: number;
    price: number;
    total: number;
  }[];
}

export class RsgeClient {
  private apiKey: string;
  private companyId: string;
  private supabase: SupabaseClient<any>;

  constructor(apiKey: string, companyId: string, supabase: SupabaseClient<any>) {
    this.apiKey = apiKey;
    this.companyId = companyId;
    this.supabase = supabase;
  }

  /**
   * Fetches invoices from Rs.ge API for a given date range.
   * Note: This is a placeholder structure representing the required logic.
   * Real implementation requires mapping Rs.ge SOAP/REST endpoints.
   */
  async fetchInvoices(startDate: string, endDate: string): Promise<RsgeInvoice[]> {
    console.log(`[RS.GE] Fetching invoices for company ${this.companyId} from ${startDate} to ${endDate}...`);
    
    // TODO: Implement actual Rs.ge API call with this.apiKey
    // POST https://service.rs.ge/...

    // Mock response
    return [
      {
        id: `RS-${Date.now()}-1`,
        type: 'sale',
        date: new Date().toISOString(),
        clientName: "Carrefour Georgia",
        clientTaxId: "400123456",
        totalAmount: 1450.50,
        items: [] // Parsed items
      }
    ];
  }

  /**
   * Syncs fetched invoices directly into Supabase database.
   */
  async syncToDb(invoices: RsgeInvoice[]) {
    // Start a transaction-like sequence (or use Supabase RPC for full transaction)
    for (const inv of invoices) {
      // 1. Upsert Invoice
      const { data: insertedInv, error: invError } = await this.supabase
        .from('invoices')
        .upsert({
          company_id: this.companyId,
          rs_invoice_id: inv.id,
          type: inv.type,
          date: inv.date,
          client_name: inv.clientName,
          client_tax_id: inv.clientTaxId,
          total_gel: inv.totalAmount,
          status: 'synced'
        }, { onConflict: 'company_id, rs_invoice_id' })
        .select()
        .single();

      if (invError) {
        console.error(`[RS.GE] Failed to sync invoice ${inv.id}:`, invError);
        continue;
      }

      // 2. Clear old items and insert new ones (if doing a full replace sync)
      if (insertedInv && inv.items.length > 0) {
        await this.supabase.from('invoice_items').delete().eq('invoice_id', insertedInv.id);
        
        await this.supabase.from('invoice_items').insert(
          inv.items.map(item => ({
            invoice_id: insertedInv.id,
            product_id: item.productId,
            quantity: item.quantity,
            unit_price: item.price,
            total_gel: item.total
          }))
        );
      }
    }

    return { success: true, count: invoices.length };
  }
}
