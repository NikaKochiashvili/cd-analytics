"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatusBadge } from "@/components/ui/status-badge";
import { Download, Filter, Search, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface DistributionDataRow {
  id: string;
  plate: string;
  km: number;
  fuelLiters: number;
  fuelGel: number;
  salary: number;
  boxes: number;
  orders: number;
  clients: number;
}

export default function DistributionClient({ data, isMockData }: { data: DistributionDataRow[], isMockData?: boolean }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = data.filter(d => 
    d.plate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Totals for pinned row
  const totals = filteredData.reduce((acc, curr) => ({
    km: acc.km + curr.km,
    fuelLiters: acc.fuelLiters + curr.fuelLiters,
    fuelGel: acc.fuelGel + curr.fuelGel,
    salary: acc.salary + curr.salary,
    boxes: acc.boxes + curr.boxes,
    orders: acc.orders + curr.orders,
  }), { km: 0, fuelLiters: 0, fuelGel: 0, salary: 0, boxes: 0, orders: 0 });

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">დისტრიბუციის რეპორტი</h1>
          <p className="text-muted-foreground mt-1">ავტოპარკის და მძღოლების ეფექტურობის ანალიზი</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" /> ფილტრი
          </Button>
          <Button className="gap-2">
            <Download className="h-4 w-4" /> ექსპორტი (Excel)
          </Button>
        </div>
      </div>

      {isMockData && (
        <Alert className="bg-warning/10 border-warning/20">
          <AlertCircle className="h-4 w-4 text-warning" />
          <AlertTitle className="text-warning font-bold">დემო რეჟიმი (Mock Data)</AlertTitle>
          <AlertDescription className="text-muted-foreground">
            მონაცემები არ იძებნება `dist_report_cache` ცხრილში. დარწმუნდით რომ GPS და Rs.ge ინტეგრაციები ჩართულია Settings-ში. ალტერნატიულად შეგიძლიათ ატვირთოთ Excel. ნაჩვენებია სატესტო მონაცემები.
          </AlertDescription>
        </Alert>
      )}

      <Card className="flex flex-col flex-1 bg-surface border-border overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-border bg-surface/50 flex flex-wrap gap-4 items-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="მოძებნეთ მანქანის ნომრით..." 
              className="pl-9 bg-background/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select defaultValue="this_month">
            <SelectTrigger className="w-[180px] bg-background/50">
              <SelectValue placeholder="თვე" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this_month">მიმდინარე თვე</SelectItem>
              <SelectItem value="last_month">წინა თვე</SelectItem>
              <SelectItem value="q1">Q1 2026</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-[180px] bg-background/50">
              <SelectValue placeholder="საწყობი" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">ყველა საწყობი</SelectItem>
              <SelectItem value="cp">CP (ცენტრალური)</SelectItem>
              <SelectItem value="west">დასავლეთი</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Data Table */}
        <div className="flex-1 overflow-auto">
          <Table>
            <TableHeader className="bg-surface2/80 sticky top-0 z-10 backdrop-blur-sm">
              <TableRow className="hover:bg-transparent">
                <TableHead className="font-semibold text-foreground whitespace-nowrap sticky left-0 bg-surface2/80 z-20">მანქანის ნომერი</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">მანძილი (კმ)</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">საწვავი (ლიტრი)</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">საწვავი (₾)</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">ხელფასი (₾)</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">ჯამური ხარჯი (₾)</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">ჩაბ. ყუთები</TableHead>
                <TableHead className="text-right font-semibold text-foreground whitespace-nowrap">1 ყუთის ხარჯი (₾)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Pinned Summary Row */}
              <TableRow className="bg-primary/5 hover:bg-primary/10 border-b-2 border-primary/20">
                <TableCell className="font-bold text-primary sticky left-0 bg-surface z-10 backdrop-blur-sm">CP ჯამი</TableCell>
                <TableCell className="text-right font-bold">{totals.km.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold">{totals.fuelLiters.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold">₾{totals.fuelGel.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold">₾{totals.salary.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold text-destructive">₾{(totals.fuelGel + totals.salary).toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold">{totals.boxes.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold text-success">
                  ₾{((totals.fuelGel + totals.salary) / (totals.boxes || 1)).toFixed(2)}
                </TableCell>
              </TableRow>

              {/* Data Rows */}
              {filteredData.map((row) => {
                const totalCost = row.fuelGel + row.salary;
                const costPerBox = totalCost / (row.boxes || 1);

                return (
                  <TableRow key={row.id} className="cursor-pointer group">
                    <TableCell className="font-mono sticky left-0 bg-surface group-hover:bg-secondary/50 transition-colors z-10">{row.plate}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{row.km.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{row.fuelLiters.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-muted-foreground">₾{row.fuelGel.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-muted-foreground">₾{row.salary.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-medium">₾{totalCost.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{row.boxes.toLocaleString()}</TableCell>
                    <TableCell className="text-right">
                      <StatusBadge variant={costPerBox > 1.0 ? "warning" : "success"}>
                        ₾{costPerBox.toFixed(2)}
                      </StatusBadge>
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
