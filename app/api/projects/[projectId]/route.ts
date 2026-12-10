import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import {
  badRequest,
  forbidden,
  notFound,
  unauthorized,
} from "@/lib/api-response";
import { parseRenameInput } from "@/lib/project-input";
import { prisma } from "@/lib/prisma";

type Context = { params: Promise<{ projectId: string }> };

export async function PATCH(request: Request, { params }: Context) {
  const { userId } = await auth();
  if (!userId) return unauthorized();

  const { projectId } = await params;
  const input = await parseRenameInput(request);
  if (!input.ok) return badRequest(input.error);

  const existing = await prisma.project.findUnique({
    where: { id: projectId },
    select: { ownerId: true },
  });
  if (!existing) return notFound();
  if (existing.ownerId !== userId) return forbidden();

  const project = await prisma.project.update({
    where: { id: projectId },
    data: { name: input.name },
  });

  return NextResponse.json({ project });
}

export async function DELETE(_request: Request, { params }: Context) {
  const { userId } = await auth();
  if (!userId) return unauthorized();

  const { projectId } = await params;

  const existing = await prisma.project.findUnique({
    where: { id: projectId },
    select: { ownerId: true },
  });
  if (!existing) return notFound();
  if (existing.ownerId !== userId) return forbidden();

  await prisma.project.delete({ where: { id: projectId } });

  return NextResponse.json({ success: true });
}
