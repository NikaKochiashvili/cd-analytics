"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Upload, Plus, Search, MoreHorizontal } from "lucide-react";

// Mock Data
const productsData = [
  { id: "1", sku: "CP-001", name: "CP Premium Widget", unit: "ცალი", boxUnits: 24, price: 45.00, category: "Premium" },
  { id: "2", sku: "CP-002", name: "Standard Box", unit: "ყუთი", boxUnits: 1, price: 120.00, category: "Bulk" },
  { id: "3", sku: "CP-003", name: "Bulk Pack", unit: "პალეტი", boxUnits: 100, price: 4500.00, category: "Bulk" },
  { id: "4", sku: "CP-004", name: "Specialty Item X", unit: "ცალი", boxUnits: 12, price: 85.00, category: "Special" },
];

export default function ProductsSettings() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">პროდუქტების ბაზა (Products)</h2>
          <p className="text-muted-foreground">Master Data-ს მართვა, რომელზეც ეყრდნობა ინვოისები</p>
        </div>
        <div className="flex gap-2 items-center">
          <Button variant="outline" className="gap-2">
            <Upload className="h-4 w-4" /> იმპორტი (Excel)
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" /> ექსპორტი
          </Button>
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> დამატება
          </Button>
        </div>
      </div>

      <Card className="bg-surface border-border flex flex-col overflow-hidden">
        <div className="p-4 border-b border-border bg-surface/50 flex gap-4 items-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="SKU კოდით ან დასახელებით..." 
              className="pl-9 bg-background/50"
            />
          </div>
        </div>

        <div className="overflow-auto shadow-inner">
          <Table>
            <TableHeader className="bg-surface2/80 sticky top-0 backdrop-blur-sm shadow-[0_1px_2px_rgba(0,0,0,0.1)] z-10">
              <TableRow className="hover:bg-transparent border-b-border/40">
                <TableHead className="font-semibold text-foreground">SKU (კოდი)</TableHead>
                <TableHead className="font-semibold text-foreground">დასახელება</TableHead>
                <TableHead className="font-semibold text-foreground">ერთეული</TableHead>
                <TableHead className="font-semibold text-right text-foreground">შემკვრელი (ერთ/ყუთი)</TableHead>
                <TableHead className="font-semibold text-right text-foreground">ფასი (₾)</TableHead>
                <TableHead className="text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productsData.map((product) => (
                <TableRow key={product.id} className="hover:bg-secondary/50 transition-colors border-b-border/40">
                  <TableCell className="font-mono text-muted-foreground text-xs">{product.sku}</TableCell>
                  <TableCell className="font-medium text-foreground">{product.name}</TableCell>
                  <TableCell className="text-muted-foreground">{product.unit}</TableCell>
                  <TableCell className="text-right font-medium">{product.boxUnits}</TableCell>
                  <TableCell className="text-right font-medium text-primary">₾{product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
