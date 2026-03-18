"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Filter, Search, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface SalesDataRow {
  product: string;
  sku: string;
  volume: number;
  value: number;
  clients: number;
  trend: number;
}

export default function SalesClient({ data, isMockData }: { data: SalesDataRow[], isMockData: boolean }) {
  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">გაყიდვების რეპორტი</h1>
          <p className="text-muted-foreground mt-1">შემოსავლების და მოცულობების ანალიზი Rs.ge-ს ბაზაზე</p>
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
            თქვენი `invoices` ან `invoice_items` ცხრილები ცარიელია. ნაჩვენებია სატესტო მონაცემები. 
          </AlertDescription>
        </Alert>
      )}

      <Card className="flex flex-col flex-1 bg-surface border-border overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-border bg-surface/50 flex flex-wrap gap-4 items-center">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="მოძებნეთ პროდუქტი ან კლიენტი..." 
              className="pl-9 bg-background/50"
            />
          </div>
          <Select defaultValue="this_month">
            <SelectTrigger className="w-[180px] bg-background/50">
              <SelectValue placeholder="პერიოდი" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">დღეს</SelectItem>
              <SelectItem value="this_week">ამ კვირაში</SelectItem>
              <SelectItem value="this_month">მიმდინარე თვე</SelectItem>
              <SelectItem value="ytd">წლის დასაწყისიდან (YTD)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="products" className="flex-1 flex flex-col pt-4">
          <div className="px-4">
            <TabsList className="bg-background/50">
              <TabsTrigger value="products">პროდუქტების ჭრილში</TabsTrigger>
              <TabsTrigger value="clients">კლიენტების ჭრილში</TabsTrigger>
              <TabsTrigger value="categories">კატეგორიები</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="products" className="flex-1 overflow-auto m-0 mt-4 p-0">
            <Table>
              <TableHeader className="bg-surface2/80 sticky top-0 backdrop-blur-sm z-10">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-semibold text-foreground">პროდუქტი</TableHead>
                  <TableHead className="font-semibold text-foreground">SKU / კოდი</TableHead>
                  <TableHead className="text-right font-semibold text-foreground">გაყიდული რაოდენობა</TableHead>
                  <TableHead className="text-right font-semibold text-foreground">ჯამური ღირებულება (₾)</TableHead>
                  <TableHead className="text-right font-semibold text-foreground">უნიკალური კლიენტი</TableHead>
                  <TableHead className="text-right font-semibold text-foreground">Trend (vs წინა)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row, idx) => (
                  <TableRow key={idx} className="cursor-pointer hover:bg-secondary/50 transition-colors">
                    <TableCell className="font-medium text-foreground">{row.product}</TableCell>
                    <TableCell className="font-mono text-muted-foreground">{row.sku}</TableCell>
                    <TableCell className="text-right font-medium">{row.volume.toLocaleString()}</TableCell>
                    <TableCell className="text-right font-medium text-primary">₾{row.value.toLocaleString()}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{row.clients}</TableCell>
                    <TableCell className="text-right">
                      <span className={`text-sm font-medium ${row.trend > 0 ? "text-success" : row.trend < 0 ? "text-destructive" : "text-muted-foreground"}`}>
                        {row.trend > 0 ? "+" : ""}{row.trend}%
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
            </Table>
          </TabsContent>
          
          <TabsContent value="clients" className="flex-1 flex items-center justify-center text-muted-foreground m-0 mt-4 p-0">
            კლიენტების ჭრილი — Data loading...
          </TabsContent>
          <TabsContent value="categories" className="flex-1 flex items-center justify-center text-muted-foreground m-0 mt-4 p-0">
            კატეგორიების ჭრილი — Data loading...
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
