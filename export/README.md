# COMFI FOODS public website export

Snapshot of the published COMFI FOODS website, 2026-12-23. The repo contains the original application source (Vinext / React / TypeScript), CSS, admin UI and APIs, dependency lockfile and database schema/migrations. The original hosted website uses Cloudflare D1 and R2.

The original site's catalog is not embedded in the source checkout. This export includes:
* `public-catalogue.sql` — seed for an **empty migrated database**: 39 active products, 9 active brands, product galleries, public page content, and media records.
* `public-catalogue.json` — public catalog data in JSON format.
* `media-archives/` — lossless ZIP bundles containing all 194 WebP objects referenced by the public catalog; original filenames and bytes. Run `python export/extract-media.py` to recreate and verify `export/media/`.
* `media-manifest.json` — media paths and sizes.

To restore: install dependencies with the repository's prescribed Node.js version, run migrations in `drizzle/` on a fresh D1 database, import the SQL seed, and upload the contents of `media/` to the R2 bucket root using each original filename (not the `media/` prefix). Configure the DB and BUCKET bindings in the deployment environment. For local usage see the repository root README; the original Sites-hosted sign-in is platform-specific. Build with `npm run build`. This export does not include a copy of private customer inquiries, accounts, sessions, rate limits, secrets, or Telegram credentials. Configure sensitive values privately in the target hosting environment. Do not import the seed into the existing live database without reconciling records.

No changes were made to the original deployed site.
