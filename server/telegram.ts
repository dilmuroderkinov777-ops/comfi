import { env } from "cloudflare:workers";

type PartnerInquiry = {
  id: string;
  companyName: string;
  phone: string;
  region: string;
};

export async function notifyPartnerInquiry(inquiry: PartnerInquiry) {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = env.TELEGRAM_CHAT_ID?.trim();
  if (!token || !chatId) {
    if (token || chatId) {
      console.warn("Telegram destination is not configured", {
        id: inquiry.id,
      });
    }
    return;
  }

  const singleLine = (value: string) => value.replace(/\s+/g, " ").trim();
  const text = [
    "COMFI FOODS · Yangi distribyutorlik so‘rovi",
    "",
    `Ism yoki kompaniya: ${singleLine(inquiry.companyName)}`,
    `Telefon: ${singleLine(inquiry.phone)}`,
    `Viloyat / shahar: ${singleLine(inquiry.region)}`,
  ].join("\n");

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          link_preview_options: { is_disabled: true },
        }),
        signal: AbortSignal.timeout(5000),
        redirect: "error",
      },
    );
    const result = await response.json();
    if (!response.ok || result?.ok !== true) {
      console.warn("Telegram notification rejected", {
        id: inquiry.id,
        status: response.status,
      });
    } else {
      console.info("Telegram notification sent", { id: inquiry.id });
    }
  } catch {
    // The inquiry is already saved. Avoid logging the Bot API URL or form data.
    console.warn("Telegram notification failed", { id: inquiry.id });
  }
}
