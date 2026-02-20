import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const modelSchema = z.object({
  name: z.string().min(1),
  provider: z.string().min(1),
  pricingCents: z.number().int().nonnegative().default(0)
});

export async function GET() {
  const models = await prisma.model.findMany({
    where: { isEnabled: true, isApproved: true },
    orderBy: { createdAt: "desc" }
  });
  return NextResponse.json({ models });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = modelSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const model = await prisma.model.create({
    data: {
      ...parsed.data,
      createdById: session.user.id,
      isApproved: session.user.role === "ADMIN",
      isGlobal: session.user.role === "ADMIN"
    }
  });

  return NextResponse.json({ model }, { status: 201 });
}
