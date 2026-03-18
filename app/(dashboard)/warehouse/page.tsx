"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Search, ArrowRightLeft } from "lucide-react";

// Mock Data
const warehouseData = [
  { id: "1", product: "Standard Box", sku: "CP-002", cpMain: 180, west: 45, rustavi: 20 },
  { id: "2", product: "CP Premium Widget", sku: "CP-001", cpMain: 210, west: 12, rustavi: 0 },
  { id: "3", product: "Specialty Item X", sku: "CP-004", cpMain: 55, west: 5, rustavi: 5 },
  { id: "4", product: "Bulk Pack", sku: "CP-003", cpMain: 400, west: 150, rustavi: 80 },
];

export default function WarehouseReport() {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">საწყობები (Warehouses)</h1>
          <p className="text-muted-foreground mt-1">ფილიალებს შორის ნაშთების და მოძრაობის კონტროლი</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <ArrowRightLeft className="h-4 w-4" /> შიდა გადაადგილება
          </Button>
          <Button className="gap-2">
            <Download className="h-4 w-4" /> ექსპორტი
          </Button>
        </div>
      </div>

      <Card className="flex flex-col flex-1 bg-surface border-border overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-border bg-surface/50 flex flex-wrap gap-4 items-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="მოძებნეთ პროდუქტი ან SKU..." 
              className="pl-9 bg-background/50"
            />
          </div>
        </div>

        <Tabs defaultValue="balances" className="flex-1 flex flex-col pt-4">
          <div className="px-4">
            <TabsList className="bg-background/50">
              <TabsTrigger value="balances">ნაშთები საწყობებში</TabsTrigger>
              <TabsTrigger value="transfers">შიდა გადაადგილებები (Transfers)</TabsTrigger>
              <TabsTrigger value="import_export">შემოსავლები / გასავლები</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="balances" className="flex-1 overflow-auto m-0 mt-4 p-0">
            <Table>
              <TableHeader className="bg-surface2/80 sticky top-0 backdrop-blur-sm z-10">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-semibold text-foreground">პროდუქტი</TableHead>
                  <TableHead className="font-semibold text-foreground">SKU / კოდი</TableHead>
                  <TableHead className="text-right font-bold text-primary bg-primary/5">CP (ცენტრალური)</TableHead>
                  <TableHead className="text-right font-semibold text-foreground border-l border-border/50">დასავლეთის ფილიალი</TableHead>
                  <TableHead className="text-right font-semibold text-foreground border-l border-border/50">რუსთავის ფილიალი</TableHead>
                  <TableHead className="text-right font-semibold text-foreground border-l border-border/50 bg-secondary/30">ჯამური ნაშთი</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {warehouseData.map((row) => {
                  const total = row.cpMain + row.west + row.rustavi;
                  return (
                    <TableRow key={row.id} className="cursor-pointer hover:bg-secondary/50 transition-colors">
                      <TableCell className="font-medium text-foreground">{row.product}</TableCell>
                      <TableCell className="font-mono text-muted-foreground text-xs">{row.sku}</TableCell>
                      <TableCell className="text-right font-bold text-foreground bg-primary/5">{row.cpMain.toLocaleString()}</TableCell>
                      <TableCell className="text-right text-muted-foreground border-l border-border/50">
                        <span className={row.west === 0 ? "text-destructive font-medium" : ""}>{row.west.toLocaleString()}</span>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground border-l border-border/50">
                        <span className={row.rustavi === 0 ? "text-destructive font-medium" : ""}>{row.rustavi.toLocaleString()}</span>
                      </TableCell>
                      <TableCell className="text-right font-bold bg-secondary/30 border-l border-border/50">{total.toLocaleString()}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TabsContent>
          
          <TabsContent value="transfers" className="flex-1 flex items-center justify-center text-muted-foreground m-0 mt-4 p-0">
            შიდა გადაადგილებების ისტორია — Data loading...
          </TabsContent>
          <TabsContent value="import_export" className="flex-1 flex items-center justify-center text-muted-foreground m-0 mt-4 p-0">
            მიღება-ჩაბარების აქტები (Rs.ge-დან) — Data loading...
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
