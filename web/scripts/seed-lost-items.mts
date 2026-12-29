import { db } from "../db/client";
import { lostItems } from "../db/schema";

async function main() {
  const existing = await db.select().from(lostItems).limit(1);

  if (existing.length > 0) {
    console.log("Lost items already seeded.");
  } else {
    await db.insert(lostItems).values([
      {
        title: "Black Wallet",
        description: "Black leather wallet containing university cards.",
        location: "Computer Science Department",
        status: "Lost",
      },
      {
        title: "Samsung Earbuds",
        description: "White wireless earbuds in a charging case.",
        location: "University Cafeteria",
        status: "Found",
      },
      {
        title: "Blue Water Bottle",
        description: "Blue metal water bottle with a silver cap.",
        location: "Library",
        status: "Lost",
      },
      {
        title: "Student ID Card",
        description: "University student identity card.",
        location: "Main Entrance",
        status: "Found",
      },
      {
        title: "Grey Laptop Bag",
        description: "Grey laptop bag containing notebooks.",
        location: "Parking Area",
        status: "Lost",
      },
    ]);

    console.log("5 sample lost and found items inserted successfully.");
  }

  const items = await db.select().from(lostItems);
  console.log("Current Lost & Found Records:");
  console.log(items);

  await db.$client.close();
}

main().catch(console.error);
