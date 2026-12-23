import { db } from "../db/client";
import { bookings } from "../db/schema";
import { bookSlot } from "../lib/bookings";
import { eq } from "drizzle-orm";

async function main() {
  console.log("\n--- Normal Booking Tests ---");

  for (const student of ["Sara", "Omar", "Zain"]) {
    try {
      const message = await db.transaction((tx) => bookSlot(tx, 1, student));
      console.log(message);
    } catch (error) {
      console.log(`${student}: ${error}`);
    }
  }

  console.log("\n--- Transaction Rollback Test ---");

  try {
    await db.transaction(async (tx) => {
      await bookSlot(tx, 3, "Hina");
      await bookSlot(tx, 3, "Zara");
      await bookSlot(tx, 999, "Bilal");
    });
  } catch {
    console.log("Transaction failed. All changes rolled back.");
  }

  const saved = await db.select().from(bookings).where(eq(bookings.slotId, 3));

  console.log("Wednesday saved bookings:", saved.length);

  await db.$client.close();
}

main().catch(console.error);
