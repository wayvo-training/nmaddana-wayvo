"use client";

import * as React from "react";
import {
  endOfDay,
  format,
  parseISO,
  startOfDay,
} from "date-fns";
import { CalendarIcon } from "lucide-react";
import type { DateRange } from "react-day-picker";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface VisitorDatabaseRow {
  visit_date: string | Date;
  visitors: string | number | null;
  returning_visitors:
    | string
    | number
    | null;
}

interface VisitorChartRow {
  date: Date;
  displayDate: string;
  visitors: number;
  returning: number;
}

interface VisitorAreaChartProps {
  data?: VisitorDatabaseRow[];
}

type ChartRange =
  | "7days"
  | "30days"
  | "3months";

const chartConfig = {
  visitors: {
    label: "Visitors",
    color: "#f39b8c",
  },
  returning: {
    label: "Returning Visitors",
    color: "#75bdb7",
  },
} satisfies ChartConfig;

function convertToDate(
  value: string | Date | null | undefined,
): Date | null {
  if (!value) {
    return null;
  }

  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? null
      : value;
  }

  const valueString = String(value);

  if (
    /^\d{4}-\d{2}-\d{2}$/.test(
      valueString,
    )
  ) {
    const parsedDate =
      parseISO(valueString);

    return Number.isNaN(
      parsedDate.getTime(),
    )
      ? null
      : parsedDate;
  }

  const parsedDate =
    new Date(valueString);

  return Number.isNaN(
    parsedDate.getTime(),
  )
    ? null
    : parsedDate;
}

function isVisitorChartRow(
  item: VisitorChartRow | null,
): item is VisitorChartRow {
  return item !== null;
}

export default function VisitorAreaChart({
  data = [],
}: VisitorAreaChartProps) {
  const [range, setRange] =
    React.useState<ChartRange>(
      "3months",
    );

  const [dateRange, setDateRange] =
    React.useState<
      DateRange | undefined
    >(undefined);

  const chartData =
    React.useMemo<
      VisitorChartRow[]
    >(() => {
      return data
        .map(
          (
            item,
          ): VisitorChartRow | null => {
            const date =
              convertToDate(
                item.visit_date,
              );

            if (!date) {
              return null;
            }

            return {
              date,
              displayDate: format(
                date,
                "MMM d",
              ),
              visitors:
                Number(
                  item.visitors,
                ) || 0,
              returning:
                Number(
                  item.returning_visitors,
                ) || 0,
            };
          },
        )
        .filter(isVisitorChartRow)
        .sort(
          (first, second) =>
            first.date.getTime() -
            second.date.getTime(),
        );
    }, [data]);

  const filteredData =
    React.useMemo<
      VisitorChartRow[]
    >(() => {
      if (dateRange?.from) {
        const from = startOfDay(
          dateRange.from,
        );

        const to = endOfDay(
          dateRange.to ??
            dateRange.from,
        );

        return chartData.filter(
          (item) =>
            item.date >= from &&
            item.date <= to,
        );
      }

      if (range === "7days") {
        return chartData.slice(-7);
      }

      if (range === "30days") {
        return chartData.slice(-30);
      }

      return chartData;
    }, [
      chartData,
      dateRange,
      range,
    ]);

  const maxValue =
    React.useMemo<number>(() => {
      if (
        filteredData.length === 0
      ) {
        return 100;
      }

      const maximum = Math.max(
        ...filteredData.map(
          (item) =>
            Math.max(
              item.visitors,
              item.returning,
            ),
        ),
      );

      return Math.max(
        100,
        Math.ceil(maximum * 1.15),
      );
    }, [filteredData]);

  function selectQuickRange(
    selectedRange: ChartRange,
  ): void {
    setRange(selectedRange);
    setDateRange(undefined);
  }

  function getRangeButtonClassName(
    selectedRange: ChartRange,
  ): string {
    const isSelected =
      range === selectedRange &&
      !dateRange;

    return `rounded px-3 py-1.5 text-xs transition ${
      isSelected
        ? "bg-muted font-medium"
        : "text-muted-foreground hover:bg-muted"
    }`;
  }

  return (
    <div className="w-full rounded-lg border bg-background p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold">
              Total Visitors
            </h2>

            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant="outline"
                    className="h-8 gap-2 px-3 text-xs font-normal"
                  />
                }
              >
                <CalendarIcon className="h-4 w-4" />

                {dateRange?.from ? (
                  dateRange.to ? (
                    <>
                      {format(
                        dateRange.from,
                        "MMM d, yyyy",
                      )}
                      {" - "}
                      {format(
                        dateRange.to,
                        "MMM d, yyyy",
                      )}
                    </>
                  ) : (
                    format(
                      dateRange.from,
                      "MMM d, yyyy",
                    )
                  )
                ) : (
                  "Pick Date Range"
                )}
              </PopoverTrigger>

              <PopoverContent
                className="w-auto p-0"
                align="start"
              >
                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={
                    setDateRange
                  }
                  numberOfMonths={1}
                  autoFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <p className="mt-1 text-xs text-muted-foreground">
            {dateRange?.from
              ? dateRange.to
                ? `Visitors from ${format(
                    dateRange.from,
                    "MMM d, yyyy",
                  )} to ${format(
                    dateRange.to,
                    "MMM d, yyyy",
                  )}`
                : `Visitors on ${format(
                    dateRange.from,
                    "MMM d, yyyy",
                  )}`
              : range === "7days"
                ? "Total for the last 7 days"
                : range === "30days"
                  ? "Total for the last 30 days"
                  : "Total for the last 3 months"}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-md border p-1">
          <button
            type="button"
            onClick={() =>
              selectQuickRange(
                "3months",
              )
            }
            className={getRangeButtonClassName(
              "3months",
            )}
          >
            Last 3 months
          </button>

          <button
            type="button"
            onClick={() =>
              selectQuickRange(
                "30days",
              )
            }
            className={getRangeButtonClassName(
              "30days",
            )}
          >
            Last 30 days
          </button>

          <button
            type="button"
            onClick={() =>
              selectQuickRange(
                "7days",
              )
            }
            className={getRangeButtonClassName(
              "7days",
            )}
          >
            Last 7 days
          </button>
        </div>
      </div>

      <div className="mt-6">
        <ChartContainer
          config={chartConfig}
          className="h-[350px] w-full"
        >
          <AreaChart
            data={filteredData}
            margin={{
              left: 0,
              right: 0,
              top: 10,
              bottom: 0,
            }}
          >
            <defs>
              <linearGradient
                id="visitorsGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#f39b8c"
                  stopOpacity={0.55}
                />

                <stop
                  offset="100%"
                  stopColor="#f39b8c"
                  stopOpacity={0.08}
                />
              </linearGradient>

              <linearGradient
                id="returningGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#75bdb7"
                  stopOpacity={0.5}
                />

                <stop
                  offset="100%"
                  stopColor="#75bdb7"
                  stopOpacity={0.08}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              vertical={false}
              strokeDasharray="0"
              className="stroke-muted"
            />

            <XAxis
              dataKey="displayDate"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{
                fontSize: 12,
              }}
              minTickGap={20}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, maxValue]}
              tick={{
                fontSize: 11,
              }}
            />

            <ChartTooltip
              cursor={{
                stroke: "#999",
                strokeWidth: 1,
              }}
              content={
                <ChartTooltipContent />
              }
            />

            <Area
              type="natural"
              dataKey="returning"
              stroke="#75bdb7"
              strokeWidth={1.5}
              fill="url(#returningGradient)"
              fillOpacity={1}
            />

            <Area
              type="natural"
              dataKey="visitors"
              stroke="#f39b8c"
              strokeWidth={1.5}
              fill="url(#visitorsGradient)"
              fillOpacity={1}
            />
          </AreaChart>
        </ChartContainer>
      </div>
    </div>
  );
}