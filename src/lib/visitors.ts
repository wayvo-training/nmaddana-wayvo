import type {
  QueryResultRow,
} from "pg";

import pool from "./db";

export interface VisitorDataRow
  extends QueryResultRow {
  id: number;
  visit_date: string | Date;
  visitors: number | string | null;
  returning_visitors:
    | number
    | string
    | null;
}

export async function getVisitorData(): Promise<
  VisitorDataRow[]
> {
  const result =
    await pool.query<VisitorDataRow>(`
      SELECT
        id,
        visit_date,
        visitors,
        returning_visitors
      FROM visitor_stats
      ORDER BY visit_date ASC;
    `);

  return result.rows;
}