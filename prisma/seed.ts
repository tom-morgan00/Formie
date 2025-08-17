import { PrismaClient } from "../app/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting to seed the database...");

  // Create example users
  const users = [
    {
      email: "john.doe@example.com",
      name: "John Doe",
    },
    {
      email: "jane.smith@example.com",
      name: "Jane Smith",
    },
    {
      email: "bob.wilson@example.com",
      name: "Bob Wilson",
    },
    {
      email: "alice.johnson@example.com",
      name: "Alice Johnson",
    },
    {
      email: "mike.brown@example.com",
      name: "Mike Brown",
    },
  ];

  for (const userData of users) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: userData,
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
