import { promises as fs } from "fs";
import path from "path";

export type Feedback = {
  name: string;
  message: string;
};

const filePath = path.join(process.cwd(), "data", "feedback.json");

export async function getFeedback(): Promise<Feedback[]> {
  const fileContents = await fs.readFile(filePath, "utf8");
  return JSON.parse(fileContents) as Feedback[];
}

export async function addFeedback(feedback: Feedback): Promise<void> {
  const currentFeedback = await getFeedback();
  currentFeedback.push(feedback);

  await fs.writeFile(
    filePath,
    JSON.stringify(currentFeedback, null, 2),
    "utf8",
  );
}
