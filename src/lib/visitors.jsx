import pool from "./db"

export async function getVisitorData() {
  const result = await pool.query(`
    SELECT
      id,
      visit_date,
      visitors,
      returning_visitors
    FROM visitor_stats
    ORDER BY visit_date ASC
  `)

  return result.rows
}