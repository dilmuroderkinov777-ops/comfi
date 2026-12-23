import { NextResponse } from "next/server";
import { Prisma } from "@/generated/prisma/client";
import { ZodError } from "zod";
import { createHash } from "node:crypto";
import { db } from "./db";
import { env } from "cloudflare:workers";
export class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export function safeOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const expected = new URL(env.SITE_URL || request.url).origin;
  if (origin !== expected)
    throw new HttpError(403, "So‘rov manbasi mos kelmadi");
}
export async function bodyJson(request: Request) {
  const text = await request.text();
  if (Buffer.byteLength(text) > 256000)
    throw new HttpError(413, "So‘rov hajmi juda katta");
  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new HttpError(400, "Noto‘g‘ri so‘rov");
  }
}
export function errorResponse(error: unknown) {
  if (error instanceof ZodError)
    return NextResponse.json(
      { error: "Maydonlarni tekshiring", fields: error.flatten().fieldErrors },
      { status: 400 },
    );
  if (error instanceof HttpError)
    return NextResponse.json(
      { error: error.message },
      { status: error.status },
    );
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2002")
      return NextResponse.json(
        { error: "Slug, SKU yoki email allaqachon mavjud" },
        { status: 409 },
      );
    if (error.code === "P2003")
      return NextResponse.json(
        {
          error: "Bog‘langan mahsulotlar bor yoki tanlangan ma’lumot topilmadi",
        },
        { status: 409 },
      );
    if (error.code === "P2025")
      return NextResponse.json(
        { error: "Ma’lumot topilmadi" },
        { status: 404 },
      );
  }
  console.error(error);
  return NextResponse.json(
    { error: "Serverda xatolik. Keyinroq urinib ko‘ring." },
    { status: 500 },
  );
}
export function clientKey(request: Request) {
  return true
    ? request.headers.get("cf-connecting-ip") || "unknown"
    : "shared";
}
export async function rateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
) {
  const digest = createHash("sha256").update(key).digest("hex");
  const now = Date.now(),
    expires = now + windowSeconds * 1000;
  const rows = await db.$queryRaw<
    { count: number }[]
  >`INSERT INTO "RateLimit" ("key","count","expiresAt") VALUES (${digest},1,${expires}) ON CONFLICT ("key") DO UPDATE SET "count"=CASE WHEN "RateLimit"."expiresAt"<${now} THEN 1 ELSE "RateLimit"."count"+1 END, "expiresAt"=CASE WHEN "RateLimit"."expiresAt"<${now} THEN ${expires} ELSE "RateLimit"."expiresAt" END RETURNING "count"`;
  if (rows[0].count > limit)
    throw new HttpError(
      429,
      "Juda ko‘p urinish. Biroz kutib qayta urinib ko‘ring.",
    );
}




