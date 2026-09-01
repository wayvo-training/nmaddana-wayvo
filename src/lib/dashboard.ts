import type {
  QueryResultRow,
} from "pg";

import pool from "./db";

export type DashboardTrend =
  | "up"
  | "down";

export interface DashboardStat
  extends QueryResultRow {
  id: number;
  title: string;
  value: string | number;
  percentage: string | number;
  description: string;
  sub_description: string;
  trend: DashboardTrend;
}

export async function getDashboardStats(): Promise<
  DashboardStat[]
> {
  const result =
    await pool.query<DashboardStat>(`
      SELECT
        id,
        title,
        value,
        percentage,
        description,
        sub_description,
        trend
      FROM dashboard_stats
      ORDER BY id;
    `);

  return result.rows;
}