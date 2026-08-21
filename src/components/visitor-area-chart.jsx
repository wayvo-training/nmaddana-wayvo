"use client"

import * as React from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"

import {
  endOfDay,
  format,
  parseISO,
  startOfDay,
} from "date-fns"

import { CalendarIcon } from "lucide-react"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

import { Calendar } from "@/components/ui/calendar"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { Button } from "@/components/ui/button"


const chartConfig = {
  visitors: {
    label: "Visitors",
    color: "#f39b8c",
  },

  returning: {
    label: "Returning Visitors",
    color: "#75bdb7",
  },
}


// Convert database date into a JavaScript Date
function convertToDate(value) {
  if (!value) return null

  // Already a Date object
  if (value instanceof Date) {
    return isNaN(value.getTime()) ? null : value
  }

  const valueString = String(value)

  // PostgreSQL date like: 2026-04-02
  // parseISO keeps the date as a local calendar date
  if (/^\d{4}-\d{2}-\d{2}$/.test(valueString)) {
    const date = parseISO(valueString)

    return isNaN(date.getTime()) ? null : date
  }

  // PostgreSQL timestamp
  const date = new Date(valueString)

  return isNaN(date.getTime()) ? null : date
}


export default function VisitorAreaChart({ data = [] }) {

  const [range, setRange] = React.useState("3months")

  // Calendar range
  const [dateRange, setDateRange] = React.useState(undefined)


  /*
   * Convert database data into chart data
   *
   * Example database data:
   *
   * {
   *   visit_date: "2026-04-02",
   *   visitors: 120,
   *   returning_visitors: 70
   * }
   *
   * becomes:
   *
   * {
   *   date: Date,
   *   displayDate: "Apr 2",
   *   visitors: 120,
   *   returning: 70
   * }
   */
  const chartData = React.useMemo(() => {

    return data
      .map((item) => {

        const date = convertToDate(item.visit_date)

        if (!date) {
          return null
        }

        return {
          date,
          displayDate: format(date, "MMM d"),
          visitors: Number(item.visitors) || 0,
          returning: Number(item.returning_visitors) || 0,
        }
      })
      .filter(Boolean)
      .sort((a, b) => a.date - b.date)

  }, [data])


  /*
   * Filter chart data
   */
  const filteredData = React.useMemo(() => {

    // --------------------------------
    // Calendar date range selected
    // --------------------------------

    if (dateRange?.from) {

      const from = startOfDay(dateRange.from)

      const to = dateRange.to
        ? endOfDay(dateRange.to)
        : endOfDay(dateRange.from)


      return chartData.filter((item) => {

        return (
          item.date >= from &&
          item.date <= to
        )

      })
    }


    // --------------------------------
    // Last 7 days
    // --------------------------------

    if (range === "7days") {
      return chartData.slice(-7)
    }


    // --------------------------------
    // Last 30 days
    // --------------------------------

    if (range === "30days") {
      return chartData.slice(-30)
    }


    // --------------------------------
    // Last 3 months
    // --------------------------------

    return chartData

  }, [chartData, dateRange, range])


  /*
   * Calculate maximum Y value dynamically
   */
  const maxValue = React.useMemo(() => {

    if (!filteredData.length) {
      return 100
    }

    const maximum = Math.max(
      ...filteredData.map((item) =>
        Math.max(
          item.visitors,
          item.returning
        )
      )
    )

    // Add some space above the highest point
    return Math.ceil(maximum * 1.15)

  }, [filteredData])


  return (

    <div className="w-full rounded-lg border bg-background p-5">

      {/* -------------------------------- Header -------------------------------- */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

        {/* Title */}

        <div>

          <div className="flex items-center gap-3">

            <h2 className="text-sm font-semibold">
              Total Visitors
            </h2>


            {/* Date Range */}

            <Popover>

              <PopoverTrigger asChild>

                <Button
                  variant="outline"
                  className="h-8 gap-2 px-3 text-xs font-normal"
                >

                  <CalendarIcon className="h-4 w-4" />


                  {dateRange?.from ? (

                    dateRange.to ? (

                      <>
                        {format(
                          dateRange.from,
                          "MMM d, yyyy"
                        )}

                        {" - "}

                        {format(
                          dateRange.to,
                          "MMM d, yyyy"
                        )}
                      </>

                    ) : (

                      format(
                        dateRange.from,
                        "MMM d, yyyy"
                      )

                    )

                  ) : (

                    "Pick Date Range"

                  )}

                </Button>

              </PopoverTrigger>


              <PopoverContent
                className="w-auto p-0"
                align="start"
              >

                <Calendar
                  mode="range"
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={1}
                  initialFocus
                />

              </PopoverContent>

            </Popover>

          </div>


          {/* Subtitle */}

          <p className="mt-1 text-xs text-muted-foreground">

            {dateRange?.from ? (

              dateRange.to ? (

                `Visitors from ${format(
                  dateRange.from,
                  "MMM d, yyyy"
                )} to ${format(
                  dateRange.to,
                  "MMM d, yyyy"
                )}`

              ) : (

                `Visitors on ${format(
                  dateRange.from,
                  "MMM d, yyyy"
                )}`

              )

            ) : (

              "Total for the last 3 months"

            )}

          </p>

        </div>


        {/* -------------------------------- Quick Filters -------------------------------- */}

        <div className="flex items-center gap-1 rounded-md border p-1">

          <button
            onClick={() => {
              setRange("3months")
              setDateRange(undefined)
            }}
            className={`rounded px-3 py-1.5 text-xs transition ${
              range === "3months" && !dateRange
                ? "bg-muted font-medium"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            Last 3 months
          </button>


          <button
            onClick={() => {
              setRange("30days")
              setDateRange(undefined)
            }}
            className={`rounded px-3 py-1.5 text-xs transition ${
              range === "30days" && !dateRange
                ? "bg-muted font-medium"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            Last 30 days
          </button>


          <button
            onClick={() => {
              setRange("7days")
              setDateRange(undefined)
            }}
            className={`rounded px-3 py-1.5 text-xs transition ${
              range === "7days" && !dateRange
                ? "bg-muted font-medium"
                : "text-muted-foreground hover:bg-muted"
            }`}
          >
            Last 7 days
          </button>

        </div>

      </div>


      {/* -------------------------------- Chart -------------------------------- */}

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

              {/* Visitors */}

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


              {/* Returning visitors */}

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


            {/* Grid */}

            <CartesianGrid
              vertical={false}
              strokeDasharray="0"
              className="stroke-muted"
            />


            {/* X Axis */}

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


            {/* Y Axis */}

            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, maxValue]}
              tick={{
                fontSize: 11,
              }}
            />


            {/* Tooltip */}

            <ChartTooltip
              cursor={{
                stroke: "#999",
                strokeWidth: 1,
              }}
              content={<ChartTooltipContent />}
            />


            {/* Returning */}

            <Area
              type="natural"
              dataKey="returning"
              stroke="#75bdb7"
              strokeWidth={1.5}
              fill="url(#returningGradient)"
              fillOpacity={1}
            />


            {/* Visitors */}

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
  )
}