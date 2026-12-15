import {
  AlertTriangle,
  Bed,
  ClipboardList,
  Clock,
  HeartPulse,
  LogIn,
  Stethoscope,
  Users,
} from "lucide-react";

import { Container, MediaSplit, PhotoHero, Section } from "@/components/layout";
import {
  buttonVariants,
  HighlightBlock,
  IconCardGrid,
  MosaicGallery,
  ProcessSteps,
  SectionHeading,
  SignalList,
} from "@/components/ui";

import { ShowcaseBlock } from "./showcase-block";

const photo = (file: string) => `/images/services/${file}`;
const photos = [
  "cirugia-portada.png",
  "cirugia-1.jpg",
  "cirugia-2.jpg",
  "cirugia-3.jpg",
  "consulta-externa-portada.png",
  "consulta-externa-espacios.jpg",
  "consulta-externa-recepcion.jpg",
].map((file) => ({ src: photo(file), alt: "Foto de ejemplo" }));

const icons = [Users, Stethoscope, Bed, Clock, ClipboardList, HeartPulse, LogIn];
const cards = Array.from({ length: 17 }, (_, index) => ({
  icon: icons[index % icons.length],
  title: `Tarjeta ${index + 1}`,
  description: "Texto de ejemplo para comprobar que la altura se iguala entre tarjetas.",
}));

const steps = [
  { title: "Ingreso", description: "Registro de datos en admisión.", icon: LogIn },
  { title: "Triage", description: "Clasificación según la gravedad.", icon: ClipboardList },
  { title: "Valoración médica", description: "Examen y estudios.", icon: Stethoscope },
  { title: "Atención", description: "Tratamiento y observación.", icon: HeartPulse },
];

const counts = [1, 2, 3, 4, 5, 6, 7];
const cardCounts = Array.from({ length: 17 }, (_, index) => index + 1);

export function BlocksShowcase() {
  return (
    <Section aria-labelledby="catalog-blocks">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          titleId="catalog-blocks"
          eyebrow="Bloques de página"
          title="Piezas de las páginas de servicios"
        />

        <ShowcaseBlock
          title="PhotoHero"
          description="Foto a todo el ancho con velo ink y datos clave."
        >
          <div className="overflow-hidden rounded-card">
            <PhotoHero
              titleId="catalog-photo-hero"
              titleAs="h2"
              eyebrow="Atención 24/7"
              title="Urgencias"
              description="Texto de ejemplo del resumen del servicio, con la altura de una descripción real."
              breadcrumbs={[{ label: "Inicio", href: "/" }, { label: "Urgencias" }]}
              image={{ src: photo("cirugia-portada.png"), alt: "Foto de ejemplo" }}
              actions={
                <a
                  href="#catalog-blocks"
                  className={buttonVariants({ variant: "inverse", size: "lg" })}
                >
                  Acción
                </a>
              }
              facts={[
                { icon: Clock, value: "24/7", label: "Todos los días" },
                { icon: Bed, value: "38", label: "Cubículos" },
                { icon: ClipboardList, value: "Triage", label: "Por gravedad" },
                { icon: HeartPulse, value: "Pediatría", label: "Para niños" },
              ]}
            />
          </div>
        </ShowcaseBlock>

        <ShowcaseBlock
          title="ProcessSteps"
          description="Lista ordenada: vertical en móvil, fila desde lg."
        >
          <ProcessSteps steps={steps} />
        </ShowcaseBlock>

        {cardCounts.map((count) => (
          <ShowcaseBlock key={`cards-${count}`} title={`IconCardGrid · n = ${count}`}>
            <IconCardGrid items={cards.slice(0, count)} />
          </ShowcaseBlock>
        ))}

        {counts.map((count) => (
          <ShowcaseBlock key={`mosaic-${count}`} title={`MosaicGallery · n = ${count}`}>
            <MosaicGallery images={photos.slice(0, count)} />
          </ShowcaseBlock>
        ))}

        <ShowcaseBlock
          title="SignalList y HighlightBlock"
          description="Variantes brand y emergency."
        >
          <div className="flex flex-col gap-6">
            <HighlightBlock
              tone="emergency"
              icon={AlertTriangle}
              title="¿Cuándo acudir?"
              description="Ante situaciones que requieren atención médica inmediata."
            >
              <SignalList
                tone="emergency"
                items={[
                  { label: "Dolor intenso" },
                  { label: "Dificultad para respirar" },
                  { label: "Sangrado abundante" },
                  { label: "Pérdida del conocimiento" },
                ]}
              />
            </HighlightBlock>
            <HighlightBlock figure="24/7" title="Atención todos los días del año" />
          </div>
        </ShowcaseBlock>

        <ShowcaseBlock title="MediaSplit" description="Con foto, invertido y con ícono (sin foto).">
          <div className="flex flex-col gap-10">
            <MediaSplit
              title="Urgencias adultos"
              eyebrow="Adultos"
              image={{ src: photo("cirugia-1.jpg"), alt: "Foto de ejemplo" }}
            >
              <p>Texto de ejemplo del bloque con imagen a la izquierda.</p>
            </MediaSplit>
            <MediaSplit
              reverse
              title="Urgencia pediátrica"
              image={{ src: photo("cirugia-2.jpg"), alt: "Foto de ejemplo" }}
            >
              <p>Texto de ejemplo del bloque con imagen a la derecha.</p>
            </MediaSplit>
            <MediaSplit title="Sin foto" icon={Stethoscope}>
              <p>Variante sin foto: ícono grande junto al título.</p>
            </MediaSplit>
          </div>
        </ShowcaseBlock>
      </Container>
    </Section>
  );
}
