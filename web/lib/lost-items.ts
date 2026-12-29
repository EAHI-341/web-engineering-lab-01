import { db } from "../db/client";
import { lostItems } from "../db/schema";
import { desc, eq, ilike } from "drizzle-orm";

export async function getLostItems(search?: string) {
  const term = search?.trim();

  if (term) {
    return db
      .select()
      .from(lostItems)
      .where(ilike(lostItems.title, `%${term}%`))
      .orderBy(desc(lostItems.createdAt));
  }

  return db.select().from(lostItems).orderBy(desc(lostItems.createdAt));
}

export async function getLostItemById(id: number) {
  const result = await db
    .select()
    .from(lostItems)
    .where(eq(lostItems.id, id))
    .limit(1);

  return result[0] ?? null;
}
