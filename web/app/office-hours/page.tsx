import { getSlots } from "@/lib/slots";
import BookButton from "./BookButton";

export const dynamic = "force-dynamic";

export default async function OfficeHoursPage() {
  const slots = await getSlots();

  return (
    <section>
      <h1>Office Hours</h1>

      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Start</th>
            <th>End</th>
            <th>Room</th>
            <th>Seats Left</th>
            <th>Book</th>
          </tr>
        </thead>

        <tbody>
          {slots.map((slot) => (
            <tr key={slot.id}>
              <td>{slot.day}</td>
              <td>{slot.start}</td>
              <td>{slot.end}</td>
              <td>{slot.room}</td>
              <td>
                {slot.capacity - slot.bookings.length} of {slot.capacity}
              </td>
              <td>
                <BookButton />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
