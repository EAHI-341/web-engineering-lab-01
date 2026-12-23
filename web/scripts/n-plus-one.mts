import { asc, eq } from "drizzle-orm";
import { db } from "../db/client";
import * as schema from "../db/schema";

async function main() {
  console.log("\n--- Version A: N+1 Queries ---");

  const allSlots = await db
    .select()
    .from(schema.slots)
    .orderBy(asc(schema.slots.id));

  for (const slot of allSlots) {
    const slotBookings = await db
      .select()
      .from(schema.bookings)
      .where(eq(schema.bookings.slotId, slot.id));

    console.log(slot.day, "Bookings:", slotBookings.length);
  }

  console.log("\n--- Version B: One Query ---");

  const results = await db.query.slots.findMany({
    with: {
      bookings: true,
    },
    orderBy: [asc(schema.slots.id)],
  });

  for (const slot of results) {
    console.log(slot.day, "Bookings:", slot.bookings.length);
  }

  await db.$client.close();
}

main().catch(console.error);
