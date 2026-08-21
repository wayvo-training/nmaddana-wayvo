import pg from "pg";

const {Pool} = pg;

const pool = new Pool({
  connectionString:
  process.env.DATABASE_URl,
});

export default pool;

