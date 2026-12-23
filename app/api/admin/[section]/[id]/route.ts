import { NextResponse } from "next/server";
import { authorize } from "@/lib/auth";
import { isSection } from "@/lib/validation";
import { safeOrigin, bodyJson, errorResponse, HttpError } from "@/lib/http";
import { getRecord, saveRecord, deleteRecord } from "@/server/admin";
type Context = { params: Promise<{ section: string; id: string }> };
export async function GET(_request: Request, { params }: Context) {
  try {
    const { section, id } = await params;
    if (!isSection(section)) throw new HttpError(404, "Bo‘lim topilmadi");
    await authorize(section);
    const record = await getRecord(section, id);
    if (!record) throw new HttpError(404, "Ma’lumot topilmadi");
    return NextResponse.json(record);
  } catch (e) {
    return errorResponse(e);
  }
}
export async function PUT(request: Request, { params }: Context) {
  try {
    safeOrigin(request);
    const { section, id } = await params;
    if (!isSection(section)) throw new HttpError(404, "Bo‘lim topilmadi");
    const user = await authorize(section);
    if (!(await getRecord(section, id)))
      throw new HttpError(404, "Ma’lumot topilmadi");
    return NextResponse.json(
      await saveRecord(section, id, await bodyJson(request), user.id),
    );
  } catch (e) {
    return errorResponse(e);
  }
}
export async function DELETE(request: Request, { params }: Context) {
  try {
    safeOrigin(request);
    const { section, id } = await params;
    if (!isSection(section)) throw new HttpError(404, "Bo‘lim topilmadi");
    const user = await authorize(section);
    await deleteRecord(section, id, user.id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return errorResponse(e);
  }
}
