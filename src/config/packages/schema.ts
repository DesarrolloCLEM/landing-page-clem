import { z } from "zod";

/**
 * Esquema de los portafolios de paquetes integrales. Es la fuente de verdad del tipo TS, de la
 * validación del build y del JSON Schema (`pnpm packages:schema`). Se escribe sin sintaxis
 * exclusiva de TS (enums, namespaces) para que Node pueda ejecutarlo con strip-types.
 */
export const PORTFOLIO_SCHEMA_VERSION = 1;

export const PORTFOLIO_THEMES = [
  "coral",
  "sky",
  "rose",
  "lavender",
  "sand",
  "teal",
  "crimson",
  "navy",
  "lime",
  "gold",
] as const;

// Lista cerrada de nombres kebab de lucide-react: el JSON no puede inyectar componentes.
export const PORTFOLIO_ICONS = [
  "heart-pulse",
  "heart",
  "hand-heart",
  "hand-helping",
  "calendar-heart",
  "stethoscope",
  "baby",
  "shield-check",
  "activity",
  "apple",
  "brain",
  "dumbbell",
  "microscope",
  "scan-line",
  "syringe",
  "clipboard-check",
  "sparkles",
  "smile",
  "droplet",
  "refresh-cw",
  "leaf",
  "user-round",
  "graduation-cap",
] as const;

const kebab = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Debe estar en kebab-case (minúsculas, números y guiones).");

const text = (description: string) => z.string().trim().min(1).max(300).describe(description);

const localImage = z
  .strictObject({
    src: z
      .string()
      .regex(
        /^\/images\/(?:[\w-]+\/)*[\w-]+\.(webp|jpg|jpeg|png|avif)$/,
        "Debe ser una ruta local que empiece por /images/ (no se aceptan URLs externas).",
      )
      .describe("Ruta local de la imagen dentro de public/, por ejemplo /images/paquetes/x.webp."),
    alt: text("Texto alternativo de la imagen, en español. Obligatorio."),
  })
  .describe("Imagen local del sitio con su texto alternativo.");

const packageItem = z
  .strictObject({
    title: text("Nombre del ítem incluido, por ejemplo «Electrocardiograma»."),
    detail: z.string().trim().min(1).max(500).optional().describe("Explicación breve del ítem."),
  })
  .describe("Ítem incluido en el paquete.");

export const packageSchema = z
  .strictObject({
    id: kebab.describe("Identificador del paquete, único dentro del portafolio (kebab-case)."),
    name: text("Nombre del paquete, por ejemplo «Bienestar esencial»."),
    audience: text(
      "Público o etapa a la que va dirigido, por ejemplo «3 a 12 años» o «Primer trimestre».",
    ).optional(),
    price: z
      .number()
      .int()
      .positive()
      .nullable()
      .describe(
        "Precio en pesos colombianos como entero (sin puntos ni símbolo). null muestra «Precio a consultar». Si cambia, reexporta el folleto PDF.",
      ),
    description: z
      .string()
      .trim()
      .min(1)
      .max(600)
      .optional()
      .describe("Descripción breve del paquete."),
    includes: kebab
      .optional()
      .describe(
        "Id de otro paquete del mismo portafolio cuyo contenido incluye este («Incluye todo lo de X, más:»).",
      ),
    items: z.array(packageItem).min(1).describe("Ítems incluidos en el paquete (mínimo 1)."),
  })
  .describe("Paquete de un portafolio.");

export const portfolioSchema = z
  .strictObject({
    $schema: z
      .string()
      .regex(
        /^(\.\.\/)+portfolio\.schema\.json$/,
        "Debe ser la ruta relativa a portfolio.schema.json.",
      )
      .optional()
      .describe("Ruta al JSON Schema, para validación y autocompletado en el editor."),
    schemaVersion: z.literal(PORTFOLIO_SCHEMA_VERSION).describe("Versión del esquema. Debe ser 1."),
    slug: kebab.describe(
      "Identificador del portafolio en la URL (kebab-case). Debe coincidir con el nombre del archivo.",
    ),
    published: z
      .boolean()
      .describe("true publica el portafolio (página, tarjeta, menú y sitemap); false lo oculta."),
    order: z
      .number()
      .int()
      .describe("Posición en el índice y el menú, ascendente. El empate se resuelve por nombre."),
    name: text("Nombre del portafolio, por ejemplo «Bienestar Digestivo»."),
    tagline: text("Eslogan corto del portafolio."),
    description: z
      .string()
      .trim()
      .min(1)
      .max(600)
      .describe("Descripción del portafolio, en texto plano (nunca se interpreta como HTML)."),
    theme: z.enum(PORTFOLIO_THEMES).describe("Tema de color, de una lista cerrada de la marca."),
    highlights: z
      .array(
        z
          .strictObject({
            icon: z.enum(PORTFOLIO_ICONS).describe("Ícono, de una lista cerrada."),
            label: text("Etiqueta del destacado, por ejemplo «Prevención»."),
          })
          .describe("Destacado con ícono y etiqueta."),
      )
      .min(1)
      .max(4)
      .optional()
      .describe("De 1 a 4 destacados que se muestran en el hero."),
    coverSlide: localImage
      .optional()
      .describe("Primera diapositiva del folleto de Canva; se muestra completa (16:9) como hero."),
    heroImage: localImage.optional().describe("Foto limpia (sin texto incrustado) para el hero."),
    shareImage: localImage
      .optional()
      .describe("Imagen para vista previa en redes (og:image), por ejemplo la portada de Canva."),
    brochure: z
      .strictObject({
        src: z
          .string()
          .regex(
            /^\/documentos\/paquetes\/[a-z0-9-]+\.pdf$/,
            "Debe ser una ruta local /documentos/paquetes/<nombre>.pdf.",
          )
          .describe("Ruta local del PDF dentro de public/."),
        sizeBytes: z.number().int().positive().describe("Tamaño del PDF en bytes."),
      })
      .optional()
      .describe(
        "Folleto PDF exportado de Canva. No se regenera solo: si cambia un precio, reexporta el PDF.",
      ),
    packages: z.array(packageSchema).min(1).describe("Paquetes del portafolio (mínimo 1)."),
  })
  .superRefine((portfolio, ctx) => {
    const ids = new Set<string>();
    portfolio.packages.forEach((pkg, index) => {
      if (ids.has(pkg.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["packages", index, "id"],
          message: `El id «${pkg.id}» está repetido en el portafolio.`,
        });
      }
      ids.add(pkg.id);
    });
    portfolio.packages.forEach((pkg, index) => {
      if (pkg.includes === undefined) return;
      if (pkg.includes === pkg.id) {
        ctx.addIssue({
          code: "custom",
          path: ["packages", index, "includes"],
          message: "Un paquete no puede incluirse a sí mismo.",
        });
      } else if (!ids.has(pkg.includes)) {
        ctx.addIssue({
          code: "custom",
          path: ["packages", index, "includes"],
          message: `Referencia a un paquete inexistente: «${pkg.includes}».`,
        });
      }
    });
  });

export type Portfolio = z.infer<typeof portfolioSchema>;
export type HealthPackage = z.infer<typeof packageSchema>;
export type PortfolioTheme = (typeof PORTFOLIO_THEMES)[number];
export type PortfolioIcon = (typeof PORTFOLIO_ICONS)[number];
