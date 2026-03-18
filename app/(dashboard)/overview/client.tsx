"use client";

import { KPICard } from "@/components/ui/kpi-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Cell } from "recharts";
import { motion, type Variants } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
} satisfies Variants;

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
} satisfies Variants;

interface OverviewDataProps {
  revenueData: { month: string, current: number, previous: number }[];
  topClients: { name: string, amount: number }[];
  kpis: {
    sales: { value: number, trend: number, sparkline: number[] },
    orders: { value: number, trend: number, sparkline: number[] },
    users: { value: number, trend: number, sparkline: number[] },
    costs: { value: number, trend: number, sparkline: number[] },
  };
  isMockData: boolean;
}

export default function OverviewClient({ data }: { data: OverviewDataProps }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">მიმოხილვა (Overview)</h1>
          <p className="text-muted-foreground mt-1">თქვენი კომპანიის მთავარი მაჩვენებლები დღევანდელი მონაცემებით</p>
        </div>
      </div>

      {data.isMockData && (
        <Alert className="bg-warning/10 border-warning/20">
          <AlertCircle className="h-4 w-4 text-warning" />
          <AlertTitle className="text-warning font-bold">დემო რეჟიმი (Mock Data)</AlertTitle>
          <AlertDescription className="text-muted-foreground">
            თქვენ ჯერ არ გაქვთ დაკავშირებული შემოსავლების სამსახურის (Rs.ge) სისტემა. ნაჩვენებია სატესტო მონაცემები. ინტეგრაციის დასაწყებად გადადით პარამეტრების მენიუში.
          </AlertDescription>
        </Alert>
      )}

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {/* ROW 1: KPI Cards */}
        <KPICard 
          title="დღევანდელი რეალიზაცია" 
          value={data.kpis.sales.value.toLocaleString()} 
          currency={true} 
          trend={data.kpis.sales.trend} 
          trendLabel="გუშინდელთან შედარებით"
          sparklineData={data.kpis.sales.sparkline}
        />
        <KPICard 
          title="აქტიური შეკვეთები" 
          value={data.kpis.orders.value} 
          trend={data.kpis.orders.trend} 
          trendLabel="w/w"
          sparklineData={data.kpis.orders.sparkline}
        />
        <KPICard 
          title="უნიკალური კლიენტები" 
          value={data.kpis.users.value} 
          trend={data.kpis.users.trend} 
          trendLabel="m/m"
          sparklineData={data.kpis.users.sparkline}
        />
        <KPICard 
          title="დისტრიბუციის ხარჯი" 
          value={data.kpis.costs.value.toLocaleString()} 
          currency={true} 
          trend={data.kpis.costs.trend} 
          trendLabel="vs წინა თვე"
          sparklineData={data.kpis.costs.sparkline}
        />

        {/* ROW 2: Charts */}
        <motion.div variants={itemVariants} className="col-span-full lg:col-span-2">
          <Card className="h-full bg-surface">
            <CardHeader>
              <CardTitle>შემოსავლების დინამიკა (12 თვე)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data.revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-muted-foreground)" stopOpacity={0.1} />
                        <stop offset="95%" stopColor="var(--color-muted-foreground)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                    <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₾${value/1000}k`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'var(--color-popover)', borderColor: 'var(--color-border)', borderRadius: '8px' }}
                      itemStyle={{ color: 'var(--color-foreground)' }}
                    />
                    <Area type="monotone" dataKey="previous" stroke="var(--color-muted-foreground)" fillOpacity={1} fill="url(#colorPrev)" name="წინა წელი" />
                    <Area type="monotone" dataKey="current" stroke="var(--color-primary)" fillOpacity={1} fill="url(#colorCurrent)" name="მიმდინარე" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants} className="col-span-full lg:col-span-2">
          <Card className="h-full bg-surface">
            <CardHeader>
              <CardTitle>ტოპ 5 კლიენტი (Top Clients)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.topClients} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="var(--color-border)" />
                    <XAxis type="number" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₾${value/1000}k`} />
                    <YAxis dataKey="name" type="category" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} width={120} />
                    <Tooltip 
                      cursor={{ fill: 'var(--color-secondary)' }}
                      formatter={(value) => [`₾${Number(value ?? 0).toLocaleString()}`, "თანხა"]}
                      contentStyle={{ backgroundColor: 'var(--color-popover)', borderColor: 'var(--color-border)', borderRadius: '8px' }}
                    />
                    <Bar dataKey="amount" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={24}>
                      {data.topClients.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 0 ? "var(--color-primary)" : "var(--color-chart-2)"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
