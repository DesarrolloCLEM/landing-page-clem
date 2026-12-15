import "server-only";

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { portfolioSchema, type Portfolio } from "./schema";

const PORTFOLIOS_DIR = path.join(process.cwd(), "src/config/packages/portfolios");
const PUBLIC_DIR = path.join(process.cwd(), "public");

// Lectura síncrona a propósito: con cacheComponents, `fs.readFileSync` es un valor predecible
// que se resuelve durante el prerender sin necesitar "use cache".
function readPortfolioFiles(): { file: string; portfolio: Portfolio }[] {
  const errors: string[] = [];
  const loaded: { file: string; portfolio: Portfolio }[] = [];
  const files = readdirSync(PORTFOLIOS_DIR)
    .filter((name) => name.endsWith(".json"))
    .sort();

  for (const file of files) {
    let raw: unknown;
    try {
      raw = JSON.parse(readFileSync(path.join(PORTFOLIOS_DIR, file), "utf8"));
    } catch {
      errors.push(`${file} › (archivo): no es un JSON válido.`);
      continue;
    }

    const result = portfolioSchema.safeParse(raw);
    if (!result.success) {
      for (const issue of result.error.issues) {
        const fieldPath = issue.path.length > 0 ? issue.path.join(".") : "(raíz)";
        errors.push(`${file} › ${fieldPath}: ${issue.message}`);
      }
      continue;
    }

    const portfolio = result.data;
    if (`${portfolio.slug}.json` !== file) {
      errors.push(
        `${file} › slug: debe coincidir con el nombre del archivo («${portfolio.slug}»).`,
      );
    }

    const { brochure } = portfolio;
    if (brochure) {
      const brochurePath = path.join(PUBLIC_DIR, brochure.src);
      if (!existsSync(brochurePath)) {
        errors.push(`${file} › brochure.src: no existe «${brochure.src}» en public/.`);
      } else if (statSync(brochurePath).size !== brochure.sizeBytes) {
        console.warn(
          `[paquetes] ${file} › brochure.sizeBytes no coincide con el tamaño real de ${brochure.src}.`,
        );
      }
    }

    loaded.push({ file, portfolio });
  }

  const filesBySlug = new Map<string, string>();
  for (const { file, portfolio } of loaded) {
    const previous = filesBySlug.get(portfolio.slug);
    if (previous) {
      errors.push(`${file} › slug: «${portfolio.slug}» está repetido en ${previous} y ${file}.`);
    } else {
      filesBySlug.set(portfolio.slug, file);
    }
  }

  if (errors.length > 0) {
    throw new Error(
      `Portafolios de paquetes inválidos:\n${errors.map((e) => `  - ${e}`).join("\n")}`,
    );
  }
  return loaded;
}

let cache: Portfolio[] | undefined;

/** Portafolios publicados, ordenados por `order` y luego por nombre. Se lee una vez por proceso. */
export function loadPublishedPortfolios(): Portfolio[] {
  const compute = () =>
    readPortfolioFiles()
      .map(({ portfolio }) => portfolio)
      .filter((portfolio) => portfolio.published)
      .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "es"));
  // En desarrollo no se memoiza, para ver las ediciones de los JSON sin reiniciar.
  if (process.env.NODE_ENV === "development") return compute();
  cache ??= compute();
  return cache;
}
