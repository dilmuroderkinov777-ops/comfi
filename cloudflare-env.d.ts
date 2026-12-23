import type { D1Database, R2Bucket } from "@cloudflare/workers-types";

declare global {
  namespace Cloudflare {
    interface Env {
      DB?: D1Database;
      BUCKET?: R2Bucket;
      COMFI_ADMIN_EMAIL?: string;
      SITE_URL?: string;
      TELEGRAM_BOT_TOKEN?: string;
      TELEGRAM_CHAT_ID?: string;
      CONNECTORS?: import("./lib/connector-contract.mjs").ConnectorBinding;
    }
  }
}
