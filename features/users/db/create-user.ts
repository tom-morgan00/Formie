import { prisma } from "@/lib/prisma";
import { CreateUserSchema } from "@/features/users/schemas";
import { hashPassword } from "@/features/users/utils";

export async function createUser(data: CreateUserSchema) {
  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email },
  });

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  // Hash the password
  const hashedPassword = await hashPassword(data.password);

  // Create new user
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user;
}
