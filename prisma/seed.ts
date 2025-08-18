import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/features/users/utils";

async function main() {
  console.log("🌱 Starting to seed the database...");

  // Create example users with passwords
  const users = [
    {
      email: "john.doe@example.com",
      name: "John Doe",
      password: "password123",
    },
    {
      email: "jane.smith@example.com",
      name: "Jane Smith",
      password: "password123",
    },
    {
      email: "bob.wilson@example.com",
      name: "Bob Wilson",
      password: "password123",
    },
    {
      email: "alice.johnson@example.com",
      name: "Alice Johnson",
      password: "password123",
    },
    {
      email: "mike.brown@example.com",
      name: "Mike Brown",
      password: "password123",
    },
  ];

  for (const userData of users) {
    // Hash the password for each user
    const hashedPassword = await hashPassword(userData.password);

    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
      },
    });
    console.log(`✅ Created/Updated user: ${user.name} (${user.email})`);
  }

  console.log("🎉 Database seeding completed!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
