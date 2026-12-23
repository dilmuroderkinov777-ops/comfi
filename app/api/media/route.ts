import { NextResponse } from "next/server";
import { authorize } from "@/lib/auth";
import { safeOrigin, errorResponse, HttpError, rateLimit } from "@/lib/http";
import { mediaSchema } from "@/lib/validation";
import { storeUpload } from "@/lib/storage";
import { db } from "@/lib/db";
export async function POST(request: Request) {
  try {
    safeOrigin(request);
    const user = await authorize("media");
    await rateLimit(`media:${user.id}`, 40, 3600);
    const size = Number(request.headers.get("content-length") || 0);
    if (size > 11 * 1024 * 1024)
      throw new HttpError(413, "Fayl hajmi juda katta");
    const form = await request.formData(),
      file = form.get("file");
    if (!(file instanceof File) || file.size > 10 * 1024 * 1024)
      throw new HttpError(400, "10 MB gacha fayl tanlang");
    const { altText } = mediaSchema.parse({ altText: form.get("altText") });
    const stored = await storeUpload(file);
    return NextResponse.json(
      await db.media.create({ data: { ...stored, altText } }),
      { status: 201 },
    );
  } catch (e) {
    return errorResponse(e);
  }
}
