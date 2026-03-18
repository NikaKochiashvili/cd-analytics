"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { AlertTriangle, Download, Plus, Search } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// Mock Data
const stockData = [
  { id: "1", product: "Standard Box", sku: "CP-002", dailyAvg: 110, currentQty: 180, lifecycle: 1.6 }, // Critical
  { id: "2", product: "CP Premium Widget", sku: "CP-001", dailyAvg: 45, currentQty: 210, lifecycle: 4.6 },  // Warning
  { id: "3", product: "Specialty Item X", sku: "CP-004", dailyAvg: 5, currentQty: 55, lifecycle: 11.0 },   // OK
  { id: "4", product: "Bulk Pack", sku: "CP-003", dailyAvg: 20, currentQty: 400, lifecycle: 20.0 },        // OK
];

export default function StockAnalysis() {
  const sortedData = [...stockData].sort((a, b) => a.lifecycle - b.lifecycle);
  const criticalItems = sortedData.filter(d => d.lifecycle < 3);

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">მარაგები (Stock Analysis)</h1>
          <p className="text-muted-foreground mt-1">დარჩენილი სასიცოცხლო ციკლი და შეკვეთის ფორმირება</p>
        </div>
        <div className="flex items-center gap-2">
          <Button className="gap-2">
            <Plus className="h-4 w-4" /> შეკვეთის ფურცლის გენერაცია
          </Button>
        </div>
      </div>

      {criticalItems.length > 0 && (
        <Alert variant="destructive" className="bg-destructive/10 border-destructive outline-none">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle className="font-bold tracking-wide">კრიტიკული მარაგები!</AlertTitle>
          <AlertDescription>
            {criticalItems.length} პროდუქტის მარაგი ამოიწურება 3 დღეში მიმდინარე გაყიდვების ტემპით. სასწრაფოდ დაგეგმეთ შევსება.
          </AlertDescription>
        </Alert>
      )}

      <Card className="flex flex-col flex-1 bg-surface border-border overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-border bg-surface/50 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="ძიება..." 
              className="pl-9 bg-background/50"
            />
          </div>
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
            <Download className="h-4 w-4" /> Export CSV
          </Button>
        </div>

        <div className="flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-surface2/80 sticky top-0 backdrop-blur-sm z-10">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-foreground">სტატუსი</TableHead>
                <TableHead className="font-semibold text-foreground">პროდუქტი</TableHead>
                <TableHead className="font-semibold text-foreground">SKU</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">დღიური გაყიდვები (საშ.)</TableHead>
                <TableHead className="text-right font-semibold text-foreground">მიმდინარე ნაშთი</TableHead>
                <TableHead className="text-right font-semibold text-foreground">სასიცოცხლო ციკლი</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedData.map((row) => {
                let statusConfig = { variant: "success", label: "OK", textClass: "text-foreground" };
                if (row.lifecycle < 3) {
                  statusConfig = { variant: "destructive", label: "კრიტიკული", textClass: "text-destructive font-bold" };
                } else if (row.lifecycle < 7) {
                  statusConfig = { variant: "warning", label: "გაფრთხილება", textClass: "text-warning font-semibold" };
                }

                return (
                  <TableRow key={row.id} className="cursor-pointer hover:bg-secondary/50">
                    <TableCell>
                      {/* @ts-ignore - statusConfig variant is perfectly aligned with components */}
                      <StatusBadge variant={statusConfig.variant} dot>
                        {statusConfig.label}
                      </StatusBadge>
                    </TableCell>
                    <TableCell className="font-medium text-foreground">{row.product}</TableCell>
                    <TableCell className="font-mono text-muted-foreground text-xs">{row.sku}</TableCell>
                    <TableCell className="text-right font-medium">{row.dailyAvg}</TableCell>
                    <TableCell className="text-right font-medium">{row.currentQty}</TableCell>
                    <TableCell className={`text-right ${statusConfig.textClass}`}>
                      {row.lifecycle.toFixed(1)} დღე
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
