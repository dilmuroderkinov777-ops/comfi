import { NextResponse } from "next/server";
import { authorize } from "@/lib/auth";
import { isSection } from "@/lib/validation";
import { safeOrigin, bodyJson, errorResponse, HttpError } from "@/lib/http";
import { listRecords, saveRecord } from "@/server/admin";
type Context = { params: Promise<{ section: string }> };
export async function GET(request: Request, { params }: Context) {
  try {
    const { section } = await params;
    if (!isSection(section)) throw new HttpError(404, "Bo‘lim topilmadi");
    await authorize(section);
    const url = new URL(request.url);
    return NextResponse.json(
      await listRecords(
        section,
        url.searchParams.get("q") || "",
        url.searchParams.get("status") || "",
      ),
    );
  } catch (e) {
    return errorResponse(e);
  }
}
export async function POST(request: Request, { params }: Context) {
  try {
    safeOrigin(request);
    const { section } = await params;
    if (!isSection(section)) throw new HttpError(404, "Bo‘lim topilmadi");
    const user = await authorize(section);
    return NextResponse.json(
      await saveRecord(section, null, await bodyJson(request), user.id),
      { status: 201 },
    );
  } catch (e) {
    return errorResponse(e);
  }
}
