import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";

interface AuditInput {
  actorUserId?: string | null;
  action: string;
  resourceType: string;
  resourceId?: string | null;
  metadata?: Record<string, unknown>;
}

export async function logAuditEvent(input: AuditInput): Promise<void> {
  try {
    const hdrs = await headers();
    const forwardedFor = hdrs.get("x-forwarded-for");
    const ipAddress = forwardedFor?.split(",")[0]?.trim() || hdrs.get("x-real-ip") || "127.0.0.1";

    await prisma.auditLog.create({
      data: {
        actorUserId: input.actorUserId ?? null,
        action: input.action,
        resourceType: input.resourceType,
        resourceId: input.resourceId ?? null,
        metadataJson: input.metadata ? JSON.stringify(input.metadata) : null,
        ipAddress,
      },
    });
  } catch (err) {
    // Audit logging should never crash the user request, but should be logged server-side
    console.error("Failed to write audit log:", err);
  }
}
