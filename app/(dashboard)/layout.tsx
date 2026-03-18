import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { Database } from "@/types/database";
import Link from "next/link";
import { 
  LayoutDashboard, 
  Settings, 
  MapPin, 
  BarChart3, 
  Package, 
  LogOut, 
  Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const supabase = createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll() {}
      }
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  // Navigation Links matching Phase 3 reporting plan
  const navLinks = [
    { name: "მიმოხილვა", href: "/overview", icon: LayoutDashboard },
    { name: "დისტრიბუცია", href: "/distribution", icon: MapPin },
    { name: "გაყიდვები", href: "/sales", icon: BarChart3 },
    { name: "მარაგები (Alerts)", href: "/stock", icon: Package },
    { name: "საწყობები", href: "/warehouse", icon: Building2 },
    { name: "პარამეტრები", href: "/settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-border bg-surface/50 backdrop-blur-md flex flex-col hidden lg:flex">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="font-mono text-xl font-semibold tracking-widest uppercase">
            CP <span className="text-primary">•</span> Analytics
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.name}
                href={link.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors group"
              >
                <Icon className="h-4 w-4 group-hover:text-primary transition-colors" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-border mt-auto">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs uppercase">
              {user?.email?.slice(0, 2) || "U"}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium truncate">{user?.email || "User"}</span>
              <span className="text-xs text-muted-foreground">Admin</span>
            </div>
          </div>
          
          <form action="/auth/signout" method="post">
            <Button
              type="submit"
              variant="ghost"
              className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="mr-2 h-4 w-4" />
              გასვლა
            </Button>
          </form>
        </div>
      </aside>

      {/* Main App Area */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden relative">
        {/* Mobile Header (simplified for boilerplate) */}
        <header className="h-16 lg:hidden border-b border-border bg-surface flex items-center px-4">
          <div className="font-mono text-lg font-semibold tracking-widest uppercase">
            CP <span className="text-primary">•</span> Analytics
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
