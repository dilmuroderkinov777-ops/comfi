import { randomUUID } from "node:crypto";
import { env } from "cloudflare:workers";
import path from "node:path";


import { HttpError } from "./http";
const types: Record<string, { ext: string; magic: (b: Buffer) => boolean }> = {
  "image/jpeg": {
    ext: "jpg",
    magic: (b) => b[0] === 255 && b[1] === 216 && b[2] === 255,
  },
  "image/png": {
    ext: "png",
    magic: (b) =>
      b.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])),
  },
  "image/webp": {
    ext: "webp",
    magic: (b) =>
      b.subarray(0, 4).toString() === "RIFF" &&
      b.subarray(8, 12).toString() === "WEBP",
  },
  "application/pdf": {
    ext: "pdf",
    magic: (b) => b.subarray(0, 5).toString() === "%PDF-",
  },
};
export function validateUpload(filename: string, mime: string, buffer: Buffer) {
  const spec = types[mime];
  if (!spec)
    throw new HttpError(
      400,
      "Faqat JPEG, PNG, WebP va PDF qabul qilinadi. SVG xavfsizlik sabab qabul qilinmaydi.",
    );
  if (!buffer.length || buffer.length > 10 * 1024 * 1024)
    throw new HttpError(400, "Fayl hajmi 10 MB dan oshmasin");
  const extension = path.extname(filename).slice(1).toLowerCase();
  if (
    ![spec.ext, ...(spec.ext === "jpg" ? ["jpeg"] : [])].includes(extension) ||
    !spec.magic(buffer)
  )
    throw new HttpError(400, "Fayl formati va tarkibi mos emas");
  if (
    mime === "application/pdf" &&
    /\/(JavaScript|JS|Launch|EmbeddedFile|OpenAction|AA)\b/.test(
      buffer.toString("latin1"),
    )
  )
    throw new HttpError(400, "Faol kontentli PDF qabul qilinmaydi");
  return spec.ext;
}
export async function storeUpload(file: File) {
  const bytes = await file.arrayBuffer();
  const extension = validateUpload(file.name, file.type, Buffer.from(bytes));
  if (!env.BUCKET) throw new HttpError(503, "Fayl saqlash sozlanmagan");
  const filename = randomUUID() + "." + extension;
  await env.BUCKET.put(filename, bytes, { httpMetadata: { contentType: file.type } });
  return { filename, url: "/media/" + filename, mimeType: file.type, size: bytes.byteLength };
}
export async function localFile(filename: string) {
  if (!/^[a-f0-9-]{36}\.(webp|png|jpg|pdf)$/.test(filename))
    throw new HttpError(404, "Fayl topilmadi");
  const file = await env.BUCKET?.get(filename);
  if (!file) throw new HttpError(404, "Fayl topilmadi");
  return file.arrayBuffer();
}
