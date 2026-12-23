import { db } from "@/lib/db";
import { localFile } from "@/lib/storage";
import { errorResponse, HttpError } from "@/lib/http";
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  try {
    const { filename } = await params;
    const media = await db.media.findUnique({
      where: { url: `/media/${filename}` },
    });
    if (!media) throw new HttpError(404, "Fayl topilmadi");
    const buffer = await localFile(filename);
    return new Response(buffer, {
      headers: {
        "Content-Type": media.mimeType,
        "X-Content-Type-Options": "nosniff",
        "Content-Disposition": `${media.mimeType === "application/pdf" ? "attachment" : "inline"}; filename="${filename}"`,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Content-Security-Policy": "default-src 'none'; sandbox",
      },
    });
  } catch (e) {
    return errorResponse(e);
  }
}

