import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Minimal internal-only sync endpoint for seeding demo data
export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient<any>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll() {},
        },
      }
    );

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("users")
      .select("company_id, role")
      .eq("id", user.id)
      .single();

    if (!profile || profile.role !== "admin") {
      return NextResponse.json({ error: "Forbidden - Admins only" }, { status: 403 });
    }

    const { mode } = await req.json(); // { mode: 'demo' }

    if (mode !== "demo") {
      return NextResponse.json({ error: "Only demo mode is supported in this build" }, { status: 400 });
    }

    const companyId = profile.company_id;

    // Seed a tiny, deterministic demo dataset for the current company
    const { error: invoicesError } = await supabase.from("invoices").insert([
      {
        company_id: companyId,
        rs_invoice_id: "DEMO-INV-001",
        type: "sale",
        date: "2025-01-10",
        client_name: "Carrefour Georgia",
        client_tax_id: "123456789",
        warehouse_id: null,
        driver_id: null,
        total_gel: 45000,
        status: "paid",
      },
      {
        company_id: companyId,
        rs_invoice_id: "DEMO-INV-002",
        type: "sale",
        date: "2025-01-11",
        client_name: "Nikora Supermarket",
        client_tax_id: "987654321",
        warehouse_id: null,
        driver_id: null,
        total_gel: 38000,
        status: "paid",
      },
    ]);

    if (invoicesError) {
      console.error("[SYNC DEMO] invoices error", invoicesError);
    }

    const { error: distError } = await supabase.from("dist_report_cache").insert([
      {
        company_id: companyId,
        vehicle_plate: "AA-123-BB",
        month: "2025-01",
        distance_km: 3450,
        fuel_liters: 410,
        fuel_gel: 1210,
        salary_gel: 1500,
        total_cost: 3450,
        boxes: 3400,
        orders: 156,
        unique_clients: 42,
        cost_per_box: 1.01,
      },
    ]);

    if (distError) {
      console.error("[SYNC DEMO] dist_report_cache error", distError);
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("[SYNC API ERROR]", err);
    return NextResponse.json({ error: err.message || "Internal server error" }, { status: 500 });
  }
}
