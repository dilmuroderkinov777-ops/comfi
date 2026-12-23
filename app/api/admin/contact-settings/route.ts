import { NextResponse } from "next/server";
import { authorize } from "@/lib/auth";
import { bodyJson, errorResponse, safeOrigin } from "@/lib/http";
import {
  getContactSettings,
  saveContactSettings,
} from "@/server/contact-settings";

export async function GET() {
  try {
    await authorize("settings");
    return NextResponse.json(await getContactSettings());
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PUT(request: Request) {
  try {
    safeOrigin(request);
    await authorize("settings");
    return NextResponse.json(
      await saveContactSettings(await bodyJson(request)),
    );
  } catch (error) {
    return errorResponse(error);
  }
}
