import { PrismaClient } from "@/generated/prisma/client";
import { PrismaD1 } from "@prisma/adapter-d1";
import { env } from "cloudflare:workers";

if (!env.DB) throw new Error("Missing COMFI database binding");
export const database = env.DB;
export const db = new PrismaClient({ adapter: new PrismaD1(database) });



