// Lets node:test import Next.js source that uses the "@/..." alias and extensionless imports.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src");

export async function resolve(specifier, context, next) {
  const parent = context.parentURL?.startsWith("file:") ? path.dirname(fileURLToPath(context.parentURL)) : undefined;
  const base = specifier.startsWith("@/")
    ? path.join(SRC, specifier.slice(2))
    : specifier.startsWith(".") && parent?.startsWith(SRC)
      ? path.resolve(parent, specifier)
      : undefined;
  if (!base) return next(specifier, context);
  const file = [base, `${base}.ts`, path.join(base, "index.ts")].find((candidate) =>
    fs.statSync(candidate, { throwIfNoEntry: false })?.isFile(),
  );
  return next(pathToFileURL(file ?? base).href, context);
}
