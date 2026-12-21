import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await prisma.savedPassenger.findUnique({ where: { id } });

  if (!existing || existing.userId !== user.id) {
    return NextResponse.json({ error: "Passenger not found" }, { status: 404 });
  }

  await prisma.savedPassenger.delete({ where: { id } });

  await logAuditEvent({
    actorUserId: user.id,
    action: "PASSENGER_REMOVED",
    resourceType: "SavedPassenger",
    resourceId: id,
  });

  return NextResponse.json({ ok: true });
}
