import { getSlots } from "@/lib/slots";
import BookButton from "./BookButton";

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
            <th>Location</th>
            <th>Book</th>
          </tr>
        </thead>

        <tbody>
          {slots.map((slot, index) => (
            <tr key={index}>
              <td>{slot.day}</td>
              <td>{slot.start}</td>
              <td>{slot.end}</td>
              <td>{slot.location}</td>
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
