import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passengerHash = await bcrypt.hash("Passenger@123", 12);
  const adminHash = await bcrypt.hash("Admin@123", 12);

  const passenger = await prisma.user.upsert({
    where: { email: "passenger@railreserve.in" },
    update: {},
    create: {
      name: "Aarav Sharma",
      email: "passenger@railreserve.in",
      phone: "9876543210",
      passwordHash: passengerHash,
      role: "PASSENGER",
      savedPassengers: {
        create: [
          {
            fullName: "Aarav Sharma",
            age: 28,
            gender: "MALE",
            berthPreference: "LOWER",
            isSeniorCitizen: false,
          },
          {
            fullName: "Meera Sharma",
            age: 62,
            gender: "FEMALE",
            berthPreference: "LOWER",
            isSeniorCitizen: true,
          },
        ],
      },
    },
  });

  const admin = await prisma.user.upsert({
    where: { email: "admin@railreserve.in" },
    update: {},
    create: {
      name: "Railway System Admin",
      email: "admin@railreserve.in",
      phone: "9999900000",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });

  console.log("Seeded demo accounts:", {
    passenger: passenger.email,
    admin: admin.email,
  });
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
