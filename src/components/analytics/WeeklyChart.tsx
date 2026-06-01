import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useState } from "react";
import { t } from "i18next";

const chartConfig = {
  current_week: {
    label: "Current Week",
    color: "hsl(var(--chart-1))",
  },
  past_week: {
    label: "Past Week",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

const WeeklyChart = ({ charts }: { charts: any }) => {
  const [activeChart, setActiveChart] = useState<"invoices" | "orders">(
    "orders"
  );

  const chartData = charts?.map((item: any) => ({
    date: item.day,
    current_week: item?.[activeChart]?.current_week,
    past_week: item?.[activeChart]?.past_week,
  }));

  const invoicesTotal = charts?.reduce(
    (acc: number, curr: any) => acc + curr?.invoices?.current_week,
    0
  );

  const ordersTotal = charts?.reduce(
    (acc: number, curr: any) => acc + curr?.orders?.current_week,
    0
  );

  return (
    <Card className="col-span-full">
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle className="mb-2">
            {t("missions")} - {t("weekly")}
          </CardTitle>

          <CardDescription>
            Showing total orders and invoices for the last 7 days
          </CardDescription>
        </div>
        <div className="flex">
          {["invoices", "orders"].map((key) => {
            return (
              <button
                key={key}
                data-active={activeChart === key}
                className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 even:border-s data-[active=true]:bg-muted/50 sm:border-s sm:border-t-0 sm:px-8 sm:py-6"
                onClick={() => setActiveChart(key as "invoices" | "orders")}
              >
                <span className="text-xs text-muted-foreground">
                  {key === "invoices" ? t("sales") : t("orders")}
                </span>
                <span className="text-lg font-bold leading-none sm:text-3xl">
                  {key === "invoices" ? invoicesTotal : ordersTotal}
                </span>
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="fillCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="20%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.9}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-1))"
                  stopOpacity={0.2}
                />
              </linearGradient>

              <linearGradient id="fillPast" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="20%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.9}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(var(--chart-2))"
                  stopOpacity={0.2}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Area
              dataKey="past_week"
              type="natural"
              fill="url(#fillPast)"
              stroke="hsl(var(--chart-1))"
              stackId="a"
            />

            <Area
              dataKey="current_week"
              type="natural"
              fill="url(#fillCurrent)"
              stroke="hsl(var(--chart-2))"
              stackId="a"
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default WeeklyChart;
