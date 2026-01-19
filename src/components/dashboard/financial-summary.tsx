 "use client";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { DollarSign, Building, TrendingUp, Users } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPortfolioFinancialSummary, getProperties } from "@/lib/data";

const portfolioSummary = getPortfolioFinancialSummary();
const properties = getProperties();
const chartData = properties[0].financials.incomeHistory;

const kpiData = [
    {
        title: "Total YTD Income",
        value: portfolioSummary.totalYTDIncome,
        icon: DollarSign,
        isCurrency: true
    },
    {
        title: "Total YTD Expenses",
        value: portfolioSummary.totalYTDExpenses,
        icon: DollarSign,
        isCurrency: true
    },
    {
        title: "Net YTD Cashflow",
        value: portfolioSummary.totalYTDCashflow,
        icon: TrendingUp,
        isCurrency: true
    },
    {
        title: "Occupancy Rate",
        value: portfolioSummary.occupancyRate,
        icon: Users,
        isCurrency: false,
        suffix: "%"
    }
]

export function FinancialSummary() {
  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
            <Card key={kpi.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                    <kpi.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {kpi.isCurrency ? formatCurrency(kpi.value) : kpi.value}{kpi.suffix}
                    </div>
                </CardContent>
            </Card>
        ))}
    </div>
  );
}
