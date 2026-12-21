import type { Metadata } from "next";

import { pageOpenGraph } from "@/config/seo";
import { HomePage } from "@/features/home";

export const metadata: Metadata = {
  // The home is the brand page: its own title without the "Inicio - …" template.
  title: { absolute: "Clínica La Esperanza Montería | Urgencias 24 horas y cirugía" },
  description:
    "Clínica La Esperanza en Montería, Córdoba: urgencias 24 horas, cirugía, hospitalización, cuidado crítico y consulta externa con calidad, calidez y confianza.",
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph("/"),
};

export default function Page() {
  return <HomePage />;
}
