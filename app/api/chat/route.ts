import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { apiRateLimit } from "@/lib/rate-limit";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const chatRequestSchema = z.object({
  chatId: z.string().cuid().optional(),
  modelId: z.string().cuid(),
  prompt: z.string().min(1),
  regenerate: z.boolean().optional()
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { success } = await apiRateLimit.limit(`chat:${session.user.id}`);
  if (!success) {
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const body = chatRequestSchema.safeParse(await request.json());
  if (!body.success) {
    return NextResponse.json({ error: body.error.flatten() }, { status: 400 });
  }

  const existingChat = body.data.chatId
    ? await prisma.chat.findUnique({ where: { id: body.data.chatId } })
    : null;

  const chat =
    existingChat && existingChat.userId === session.user.id
      ? await prisma.chat.update({ where: { id: existingChat.id }, data: { updatedAt: new Date() } })
      : await prisma.chat.create({ data: { userId: session.user.id, title: body.data.prompt.slice(0, 30) } });

  await prisma.message.create({
    data: { chatId: chat.id, role: "user", content: body.data.prompt }
  });

  const response = `Streaming placeholder for model ${body.data.modelId}: ${body.data.prompt}`;

  await prisma.message.create({
    data: { chatId: chat.id, role: "assistant", content: response, tokenCount: response.length }
  });

  return NextResponse.json({ chatId: chat.id, response });
}
