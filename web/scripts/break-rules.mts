import { db } from "../db/client";
import { bookings, slots } from "../db/schema";

async function main() {
  async function testRule(label: string, action: () => Promise<unknown>) {
    try {
      await action();
      console.log(`${label}: SAVED`);
    } catch (error) {
      console.log(`${label}: REJECTED`);
      console.log(String(error).split("\n")[0]);
    }
  }

  await testRule("Invalid slot ID", () =>
    db.insert(bookings).values({
      slotId: 999,
      student: "Ahmed",
    }),
  );

  await testRule("First booking", () =>
    db.insert(bookings).values({
      slotId: 5,
      student: "Ali",
    }),
  );

  await testRule("Duplicate booking", () =>
    db.insert(bookings).values({
      slotId: 5,
      student: "Ali",
    }),
  );

  await testRule("Zero capacity", () =>
    db.insert(slots).values({
      day: "Saturday",
      start: "10:00",
      end: "11:00",
      room: "Room 214",
      capacity: 0,
    }),
  );

  await db.$client.close();
}

main().catch(console.error);
