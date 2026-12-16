import { getFeedback } from "@/lib/feedback";
import { saveFeedback } from "./actions";

export default async function FeedbackPage() {
  const feedbackList = await getFeedback();

  return (
    <section>
      <h1>Feedback</h1>

      <form action={saveFeedback}>
        <div>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" required />
        </div>

        <div>
          <label htmlFor="message">Message:</label>
          <textarea id="message" name="message" required />
        </div>

        <button type="submit">Submit Feedback</button>
      </form>

      <h2>Submitted Feedback</h2>

      {feedbackList.map((item, index) => (
        <div key={index}>
          <h3>{item.name}</h3>
          <p>{item.message}</p>
        </div>
      ))}
    </section>
  );
}
