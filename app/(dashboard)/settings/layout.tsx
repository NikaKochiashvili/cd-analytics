"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plug, Users, Package, SlidersHorizontal } from "lucide-react";

const settingsNav = [
  { name: "ინტეგრაციები", href: "/settings/connections", icon: Plug },
  { name: "მომხმარებლები", href: "/settings/users", icon: Users },
  { name: "პროდუქტების ბაზა", href: "/settings/products", icon: Package },
  { name: "HR / ხელფასები", href: "/settings/hr", icon: Users },
  { name: "ზოგადი პარამეტრები", href: "/settings", icon: SlidersHorizontal, exact: true },
];

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col h-full gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">პარამეტრები (Settings)</h1>
        <p className="text-muted-foreground mt-1">მართეთ თქვენი კომპანიის ინტეგრაციები, მომხმარებლები და მონაცემები</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8 flex-1">
        <aside className="w-full md:w-64 shrink-0">
          <nav className="flex space-x-2 md:flex-col md:space-x-0 md:space-y-1 overflow-x-auto pb-4 md:pb-0">
            {settingsNav.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact 
                ? pathname === item.href 
                : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </aside>
        <main className="flex-1 w-full max-w-4xl">
          {children}
        </main>
      </div>
    </div>
  );
}
