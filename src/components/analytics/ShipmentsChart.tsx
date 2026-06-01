import {
  Bar,
  BarChart,
  CartesianGrid,
  Rectangle,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { t } from "i18next";
import moment from "moment";

export function ShipmentsChart() {
  const day = moment().format("ddd");

  const chartData = [
    {
      name: t("days.sat"),
      key: "sat",
      amount: 5,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: t("days.sun"),
      amount: 3,
      key: "sun",
      fill: "hsl(var(--chart-2))",
    },
    {
      name: t("days.mon"),
      key: "mon",
      amount: 4,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: t("days.tue"),
      key: "tue",
      amount: 3,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: t("days.wed"),
      key: "wed",
      amount: 5,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: t("days.thu"),
      key: "thu",
      amount: 3,
      fill: "hsl(var(--chart-2))",
    },
    {
      name: t("days.fri"),
      key: "fri",
      amount: 3,
      fill: "hsl(var(--chart-2))",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("weekly-shipments")}</CardTitle>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={
            {
              label: "Amount",
              color: "hsl(var(--chart-2))",
            } as ChartConfig
          }
        >
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="name" tickMargin={5} />

            <YAxis tickLine={false} axisLine={false} tickMargin={30} />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dashed" />}
            />

            <Bar
              dataKey="amount"
              strokeWidth={2}
              radius={8}
              activeIndex={chartData.findIndex(
                (d) => d.key === day.toLowerCase()
              )}
              activeBar={({ ...props }) => {
                return <Rectangle {...props} fill={"hsl(var(--chart-1))"} />;
              }}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default ShipmentsChart;
