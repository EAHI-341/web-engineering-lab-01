import { sql } from "drizzle-orm";
import { db } from "../db/client";

async function main() {
  console.log("Preparing feedback data...");

  await db.execute(sql`
    INSERT INTO feedback (name, message)
    SELECT
      'Student ' || n,
      'Performance testing feedback'
    FROM generate_series(1, 20000) AS n
    WHERE NOT EXISTS (
      SELECT 1 FROM feedback LIMIT 1
    )
  `);

  await db.execute(sql`ANALYZE feedback`);

  console.log("\n--- EXPLAIN ANALYZE ---");

  const result = await db.execute(sql`
    EXPLAIN ANALYZE
    SELECT *
    FROM feedback
    WHERE name = 'Student 12345'
  `);

  console.log(result);

  await db.$client.close();
}

main().catch(console.error);
