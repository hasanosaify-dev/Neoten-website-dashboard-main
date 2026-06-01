import { t } from "i18next";
import { Label, Pie, PieChart } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export default function IncomeChart({
  chartData,
}: {
  chartData: {
    name: string;
    value: number;
    fill: string;
  }[];
}) {
  return (
    <Card className="space-y-4">
      <CardHeader className="items-start pb-0">
        <CardTitle>{t("payment-methods")}</CardTitle>
      </CardHeader>

      <CardContent>
        <div>
          <ChartContainer
            config={{}}
            className="aspect-square max-h-[350px] mx-auto"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel  />}
              />
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={80}
                strokeWidth={8}
              >
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-3xl font-bold"
                          >
                            {chartData
                              .reduce((acc, { value }) => acc + value, 0)
                              .toLocaleString()}
                          </tspan>

                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-muted-foreground"
                          >
                            {t("total")}
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>

        <div className="flex items-center justify-center gap-2">
          {chartData.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-sm"
                style={{ backgroundColor: item.fill }}
              />
              <p className="text-sm">{t(item.name)}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
