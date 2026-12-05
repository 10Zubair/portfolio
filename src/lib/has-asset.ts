import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * True when a file actually exists under `public/`.
 *
 * Server components call this at build time so a missing screenshot or photo
 * renders a branded placeholder instead of a broken image. Drop the real file
 * in and it is picked up on the next build with no code change.
 */
export function hasAsset(publicPath: string): boolean {
  return existsSync(join(process.cwd(), "public", publicPath.replace(/^\//, "")));
}
