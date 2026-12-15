// Genera el JSON Schema de los portafolios a partir del esquema Zod del sitio.
// Uso: pnpm packages:schema (Node ejecuta el .ts con strip-types nativo).
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { z } from "zod";

import { portfolioSchema } from "../src/config/packages/schema.ts";

const jsonSchema = z.toJSONSchema(portfolioSchema, { target: "draft-2020-12" });
const output = fileURLToPath(
  new URL("../src/config/packages/portfolio.schema.json", import.meta.url),
);

writeFileSync(output, `${JSON.stringify(jsonSchema, null, 2)}\n`);
console.log(`JSON Schema escrito en ${output}`);
