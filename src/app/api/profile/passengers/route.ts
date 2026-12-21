import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";
import { savedPassengerSchema } from "@/lib/validators/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const passengers = await prisma.savedPassenger.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ passengers });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = savedPassengerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid passenger details",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, age, gender, berthPreference } = parsed.data;
    const isSeniorCitizen =
      (gender === "MALE" && age >= 60) || (gender !== "MALE" && age >= 58);

    const passenger = await prisma.savedPassenger.create({
      data: {
        userId: user.id,
        fullName,
        age,
        gender,
        berthPreference,
        isSeniorCitizen,
      },
    });

    await logAuditEvent({
      actorUserId: user.id,
      action: "PASSENGER_ADDED",
      resourceType: "SavedPassenger",
      resourceId: passenger.id,
    });

    return NextResponse.json({ passenger }, { status: 201 });
  } catch (err) {
    console.error("Add saved passenger error:", err);
    return NextResponse.json(
      { error: "Unable to save passenger" },
      { status: 500 }
    );
  }
}
