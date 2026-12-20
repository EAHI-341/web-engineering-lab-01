import { promises as fs } from "fs";
import path from "path";

export type Feedback = {
  id: number;
  name: string;
  message: string;
};

const filePath = path.join(process.cwd(), "data", "feedback.json");

export async function getFeedback(): Promise<Feedback[]> {
  const fileContents = await fs.readFile(filePath, "utf8");
  return JSON.parse(fileContents) as Feedback[];
}

export async function addFeedback(
  feedback: Omit<Feedback, "id">,
): Promise<Feedback> {
  const currentFeedback = await getFeedback();

  const newId =
    currentFeedback.length > 0
      ? Math.max(...currentFeedback.map((item) => item.id)) + 1
      : 1;

  const newFeedback: Feedback = {
    id: newId,
    ...feedback,
  };

  currentFeedback.push(newFeedback);

  await fs.writeFile(
    filePath,
    JSON.stringify(currentFeedback, null, 2),
    "utf8",
  );

  return newFeedback;
}
