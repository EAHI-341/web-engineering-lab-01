import { count, eq } from "drizzle-orm";
import { db } from "../db/client";
import { bookings, slots } from "../db/schema";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export async function bookSlot(
  tx: Transaction,
  slotId: number,
  student: string,
) {
  const [slot] = await tx
    .select()
    .from(slots)
    .where(eq(slots.id, slotId))
    .for("update");

  if (!slot) {
    throw new Error("Slot does not exist");
  }

  const [result] = await tx
    .select({ total: count() })
    .from(bookings)
    .where(eq(bookings.slotId, slotId));

  if (result.total >= slot.capacity) {
    throw new Error("Slot is full");
  }

  await tx.insert(bookings).values({
    slotId,
    student,
  });

  return `${student} successfully booked ${slot.day}`;
}
