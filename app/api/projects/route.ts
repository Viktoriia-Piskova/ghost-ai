import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { badRequest, jsonError, unauthorized } from "@/lib/api-response";
import { parseCreateInput } from "@/lib/project-input";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return unauthorized();

  const projects = await prisma.project.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return unauthorized();

  const input = await parseCreateInput(request);
  if (!input.ok) return badRequest(input.error);

  try {
    const project = await prisma.project.create({
      data: {
        ownerId: userId,
        name: input.name,
        ...(input.id && { id: input.id }),
      },
    });
    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    // Unique constraint on id: the client-generated slug collided.
    if ((error as { code?: string }).code === "P2002") {
      return jsonError("A project with this id already exists", 409);
    }
    throw error;
  }
}
