"use server";

import { db } from "@/db/client";
import { lostItems } from "@/db/schema";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createLostItem(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const status = String(formData.get("status") ?? "");

  if (!title || !description || !location || !status) {
    redirect("/items/new?error=All%20fields%20are%20required");
  }

  if (title.length < 3 || description.length < 10 || location.length < 2) {
    redirect("/items/new?error=Please%20enter%20valid%20details");
  }

  if (status !== "Lost" && status !== "Found") {
    redirect("/items/new?error=Invalid%20item%20status");
  }

  const [item] = await db
    .insert(lostItems)
    .values({
      title,
      description,
      location,
      status,
    })
    .returning({ id: lostItems.id });

  revalidatePath("/items");

  redirect(`/items/${item.id}`);
}
