import { db } from "./client";
import { sql } from "drizzle-orm";

async function main() {
  const result = await db.execute(
    sql`SELECT table_name FROM information_schema.tables
        WHERE table_schema = 'public'
        AND table_name = 'lost_items'`,
  );

  console.log("Migration verification result:");
  console.log(result.rows);

  await db.$client.close();
}

main().catch(console.error);
