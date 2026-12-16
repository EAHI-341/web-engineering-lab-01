import { promises as fs } from "fs";
import path from "path";

export type Slot = {
  day: string;
  start: string;
  end: string;
  location: string;
};

export async function getSlots(): Promise<Slot[]> {
  const filePath = path.join(process.cwd(), "data", "slots.json");
  const fileContents = await fs.readFile(filePath, "utf8");
  return JSON.parse(fileContents) as Slot[];
}
