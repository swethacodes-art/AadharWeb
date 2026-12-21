import { NextResponse } from "next/server";
import { clearSessionCookie, getSessionUser } from "@/lib/auth";
import { logAuditEvent } from "@/lib/audit";

export async function POST() {
  const user = await getSessionUser();
  await clearSessionCookie();

  if (user) {
    await logAuditEvent({
      actorUserId: user.id,
      action: "LOGOUT",
      resourceType: "User",
      resourceId: user.id,
    });
  }

  return NextResponse.json({ ok: true });
}
