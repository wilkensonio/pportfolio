import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse } from "yaml";

const REVALIDATE_SECONDS = 300;

/**
 * Loads a YAML file from the content repo.
 * - CONTENT_BASE_URL set (e.g. https://raw.githubusercontent.com/you/pportfolio-content/main):
 *   fetched over HTTP and re-fetched at most every 5 minutes, no deploy needed.
 * - Otherwise: read from the sibling ../pportfolio-content folder (local dev).
 */
export async function loadContent<T>(file: string): Promise<T> {
  const base = process.env.CONTENT_BASE_URL;

  if (base) {
    const res = await fetch(`${base.replace(/\/$/, "")}/${file}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`Failed to load ${file}: ${res.status}`);
    return parse(await res.text()) as T;
  }

  const local = path.join(process.cwd(), "..", "pportfolio-content", file);
  return parse(await readFile(local, "utf8")) as T;
}