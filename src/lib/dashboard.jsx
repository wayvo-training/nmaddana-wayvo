import pool from "./db";

export async function getDashboardStats() {
  const result = await pool.query(`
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