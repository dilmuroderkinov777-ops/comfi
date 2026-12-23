import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { contactSchema, partnerSchema } from "@/lib/validation";
import { notifyPartnerInquiry } from "@/server/telegram";
import {
  safeOrigin,
  bodyJson,
  errorResponse,
  rateLimit,
  clientKey,
  HttpError,
} from "@/lib/http";
export async function POST(
  request: Request,
  { params }: { params: Promise<{ kind: string }> },
) {
  try {
    safeOrigin(request);
    await rateLimit(
      `inquiry:${clientKey(request)}`,
      process.env.TRUST_PROXY === "true" ? 5 : 50,
      3600,
    );
    const { kind } = await params,
      input = await bodyJson(request);
    if (kind === "contact") {
      const { trap, ...data } = contactSchema.parse(input);
      void trap;
      await rateLimit(`inquiry-email:${data.email.toLowerCase()}`, 3, 3600);
      await db.contactInquiry.create({ data });
    } else if (kind === "partner") {
      const { trap, ...data } = partnerSchema.parse(input);
      void trap;
      await rateLimit(
        `inquiry-phone:${data.phone.replace(/\D/g, "")}`,
        3,
        3600,
      );
      const inquiry = await db.partnerInquiry.create({
        data: {
          ...data,
          contactName: "",
          country: "",
          email: "",
          website: "",
          message: "",
          interestedBrands: [],
        },
      });
      await notifyPartnerInquiry(inquiry);
    } else throw new HttpError(404, "Forma topilmadi");
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    return errorResponse(e);
  }
}
