import { NextResponse } from "next/server";
import type {
  NextRequest,
} from "next/server";
import pool from "@/lib/db";

export async function GET(
  request: NextRequest,
) {
  try {
    const { searchParams } = new URL(request.url);

    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 10;

    const offset = (page - 1) * limit;

    const dataResult = await pool.query(
      `
      SELECT
        id,
        header,
        section_type,
        status,
        target,
        limit_value,
        reviewer
      FROM sections
      ORDER BY id
      LIMIT $1 OFFSET $2
      `,
      [limit, offset]
    );

    const countResult = await pool.query(
      `SELECT COUNT(*) FROM sections`
    );

    const total = Number(countResult.rows[0].count);

    return NextResponse.json({
      data: dataResult.rows,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to fetch sections",
      },
      {
        status: 500,
      }
    );
  }
}