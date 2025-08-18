"use server";

import { createUserSchema } from "@/features/users/schemas";
import { createUser } from "@/features/users/db";
import { revalidatePath } from "next/cache";

export async function createUserAction(formData: FormData) {
  try {
    // Extract and validate form data
    const rawData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    // Validate with Zod
    const validatedData = createUserSchema.parse(rawData);

    // Create user in database
    const user = await createUser(validatedData);

    // Revalidate any pages that might show user lists
    revalidatePath("/users");

    return { success: true, user };
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: "An unexpected error occurred" };
  }
}
