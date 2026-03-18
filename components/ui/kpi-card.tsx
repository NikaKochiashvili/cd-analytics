"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line } from "recharts";
import { motion } from "framer-motion";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  currency?: boolean;
  trend?: number;
  trendLabel?: string;
  sparklineData?: number[];
}

export function KPICard({
  title,
  value,
  currency = false,
  trend,
  trendLabel,
  sparklineData,
}: KPICardProps) {
  const isPositive = trend && trend > 0;
  const isNegative = trend && trend < 0;

  const chartData = sparklineData?.map((val, i) => ({ value: val, index: i }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.01 }}
      className="h-full"
    >
      <Card className="h-full bg-surface border-border flex flex-col justify-between">
        <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
          <CardTitle className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex justify-between items-end">
            <div>
              <div className="text-3xl font-bold flex items-center gap-1">
                {currency && <span className="text-muted-foreground text-xl">₾</span>}
                {value}
              </div>
              
              {trend !== undefined && (
                <div className="flex items-center gap-2 mt-1">
                  <div
                    className={`flex items-center text-xs font-medium px-1.5 py-0.5 rounded-sm ${
                      isPositive
                        ? "bg-success/20 text-success"
                        : isNegative
                        ? "bg-destructive/20 text-destructive"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isPositive ? <ArrowUpIcon className="w-3 h-3 mr-1" /> : isNegative ? <ArrowDownIcon className="w-3 h-3 mr-1" /> : null}
                    {Math.abs(trend)}%
                  </div>
                  {trendLabel && (
                    <span className="text-xs text-muted-foreground">
                      {trendLabel}
                    </span>
                  )}
                </div>
              )}
            </div>

            {chartData && chartData.length > 0 && (
              <div className="w-24 h-12">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke={isPositive ? "var(--color-success)" : isNegative ? "var(--color-destructive)" : "var(--color-primary)"}
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={true}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
