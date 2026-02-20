import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { cloudinary } from "@/lib/cloudinary";
import { z } from "zod";

const uploadSchema = z.object({
  folder: z.string().default("avatars"),
  filename: z.string().min(1)
});

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = uploadSchema.safeParse(await request.json());
  if (!body.success) {
    return NextResponse.json({ error: body.error.flatten() }, { status: 400 });
  }

  const timestamp = Math.round(new Date().getTime() / 1000);
  const params = {
    folder: body.data.folder,
    public_id: `${session.user.id}-${body.data.filename}`,
    timestamp
  };

  const signature = cloudinary.utils.api_sign_request(params, process.env.CLOUDINARY_API_SECRET ?? "");

  return NextResponse.json({
    timestamp,
    signature,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    folder: body.data.folder,
    publicId: params.public_id
  });
}
