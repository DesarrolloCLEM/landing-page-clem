import { Check, Minus } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import type { PortfolioBlock } from "../types";
import { BlockFrame, type Tone } from "./block-parts";

type ComparisonData = Extract<PortfolioBlock, { kind: "comparison" }>;
type Row = ComparisonData["rows"][number];
type Value = Row["values"][number];

const WHOLE_NUMBER = /^\d+$/;
const TOTAL_ROW = /^total$/i;

const isTotal = (row: Row) => TOTAL_ROW.test(row.feature);

/** A table whose every value is a whole number is a count: it gets aligned digits and bars. */
function isNumeric(rows: Row[]) {
  return rows.every((row) =>
    row.values.every((value) => typeof value === "string" && WHOLE_NUMBER.test(value)),
  );
}

/** Share (0-100) of the first column over the last one, such as current beds over the projection. */
function shareOfLast(row: Row) {
  const first = Number(row.values[0]);
  const last = Number(row.values.at(-1));
  return last > 0 ? Math.min(100, Math.round((first / last) * 100)) : 0;
}

function Bar({ percent }: { percent: number }) {
  return (
    <span
      aria-hidden="true"
      className="block h-1.5 w-full overflow-hidden rounded-full bg-brand-100"
    >
      <span className="block h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
    </span>
  );
}

function ValueMark({ value, numeric }: { value: Value; numeric: boolean }): ReactNode {
  if (typeof value === "string") {
    return (
      <span className={cn("text-navy", numeric ? "font-bold tabular-nums" : "font-semibold")}>
        {value}
      </span>
    );
  }
  return value ? (
    <>
      <Check aria-hidden="true" className="size-5 text-health-strong" />
      <span className="sr-only">Incluido</span>
    </>
  ) : (
    <>
      <Minus aria-hidden="true" className="size-5 text-ink-muted" />
      <span className="sr-only">No incluido</span>
    </>
  );
}

/** Desktop and tablet: a semantic table. The last column and the total row are emphasized. */
function ComparisonTable({ block, numeric }: { block: ComparisonData; numeric: boolean }) {
  const lastColumn = block.columns.length - 1;
  // Checks and dashes are centered under their header; counts go right; long texts stay left.
  const hasMarks = block.rows.some((row) => row.values.some((value) => typeof value === "boolean"));
  const align = numeric ? "text-right" : hasMarks ? "text-center" : "text-left";
  return (
    <div className="hidden overflow-hidden rounded-card border border-border bg-white shadow-card md:block">
      <table className="w-full border-collapse text-base">
        <thead>
          <tr className="bg-navy text-white">
            <th scope="col" className="px-6 py-4 text-left font-heading font-bold">
              {block.rowHeader ?? "Característica"}
            </th>
            {block.columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={cn(
                  "px-6 py-4 font-heading font-bold",
                  align,
                  numeric && index === lastColumn && "bg-primary",
                )}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row) => {
            const total = numeric && isTotal(row);
            return (
              <tr
                key={row.feature}
                className={cn("border-t border-border", total && "bg-brand-50 font-extrabold")}
              >
                <th
                  scope="row"
                  className={cn(
                    "px-6 py-4 text-left align-top",
                    total ? "font-heading font-extrabold text-navy" : "font-medium text-foreground",
                  )}
                >
                  <span className="flex flex-col gap-2">
                    {row.feature}
                    {numeric && !total ? <Bar percent={shareOfLast(row)} /> : null}
                  </span>
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={`${row.feature}-${block.columns[index] ?? index}`}
                    className={cn(
                      "px-6 py-4 align-top",
                      align,
                      numeric && "tabular-nums",
                      numeric && index === lastColumn && !total && "bg-brand-50 text-lg",
                      numeric &&
                        index === lastColumn &&
                        total &&
                        "bg-brand-100 text-xl text-primary",
                      !numeric && "text-muted",
                    )}
                  >
                    <span className={cn(typeof value === "boolean" && "flex justify-center")}>
                      <ValueMark value={value} numeric={numeric} />
                    </span>
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Mobile: every row is a card with its label and values, so no column is hidden or scrolled. */
function ComparisonCards({ block, numeric }: { block: ComparisonData; numeric: boolean }) {
  return (
    <ul className="grid gap-3 md:hidden">
      {block.rows.map((row) => {
        const total = numeric && isTotal(row);
        return (
          <li
            key={row.feature}
            className={cn(
              "flex flex-col gap-4 rounded-card border p-5 shadow-card",
              total ? "border-primary bg-brand-50" : "border-border bg-white",
            )}
          >
            <p className="font-heading text-base font-extrabold text-navy">{row.feature}</p>
            {numeric && !total ? <Bar percent={shareOfLast(row)} /> : null}
            <dl className={cn("grid gap-3", numeric && "grid-cols-3 gap-2")}>
              {row.values.map((value, index) => (
                <div
                  key={`${row.feature}-${block.columns[index] ?? index}`}
                  className={cn(
                    "flex min-w-0 gap-1",
                    numeric ? "flex-col" : "flex-col sm:flex-row sm:justify-between",
                  )}
                >
                  <dt className="text-sm leading-snug text-ink-muted">{block.columns[index]}</dt>
                  <dd
                    className={cn(
                      "flex items-center text-navy",
                      numeric && "font-heading text-2xl tabular-nums",
                    )}
                  >
                    <ValueMark value={value} numeric={numeric} />
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        );
      })}
    </ul>
  );
}

export function ComparisonBlock({
  block,
  tone,
  id,
}: {
  block: ComparisonData;
  tone: Tone;
  id: string;
}) {
  const numeric = isNumeric(block.rows);
  return (
    <BlockFrame tone={tone} id={id} title={block.title}>
      <ComparisonTable block={block} numeric={numeric} />
      <ComparisonCards block={block} numeric={numeric} />
      {block.note ? <p className="max-w-3xl text-base text-muted">{block.note}</p> : null}
    </BlockFrame>
  );
}
