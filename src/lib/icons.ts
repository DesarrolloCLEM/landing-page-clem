import {
  Activity,
  Baby,
  BedDouble,
  Brain,
  Building2,
  CalendarCheck,
  ClipboardList,
  Clock,
  Eye,
  FlaskConical,
  HeartPulse,
  Microscope,
  Pill,
  ScanLine,
  Scissors,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
  type LucideIcon,
} from "lucide-react";

// Decorative icons: the data has none, so they are picked from keywords of the item's title
// (without accents). The order matters, the first match wins.
const keywordIcons: [RegExp, LucideIcon][] = [
  [/cardio\w* pediatr|pediatr\w* cardio/, HeartPulse],
  [/cirug|quirur|quirofano|operat/, Scissors],
  [/pediatr|neonat|recien|nino|bebe|materno|gestan|embaraz|parto|obstetr/, Baby],
  [/cama|habitacion|suite|hospitaliz|estancia/, BedDouble],
  [/cuidado critico|intensiv|uci|monitor|cardio|corazon|hemodin/, HeartPulse],
  [/neuro|cerebr|nervios|mental|psiqu|psicol/, Brain],
  [/imagen|tomograf|resonan|rayos|radiolog|ecograf|mamograf/, ScanLine],
  [/laborator|muestra|patolog/, FlaskConical],
  [/oftalm|ojo|vista|visual/, Eye],
  [/farmac|medicament/, Pill],
  [/vacun|inyecc|infusion|quimio/, Syringe],
  [/cita|agenda|consulta|control|seguimiento/, CalendarCheck],
  [/equipo|personal|profesional|acompan|familia|adulto/, Users],
  [/seguridad|proteccion|calidad|garantia/, ShieldCheck],
  [/24|hora|permanente|horario|disponib|todos los dias/, Clock],
  [/tecnolog|equipos|microscop/, Microscope],
  [/triage|valoracion|evaluacion|diagnost|examen|chequeo|plan/, ClipboardList],
  [/infraestructura|espacio|instalaci|sede|consultorio|cubiculo/, Building2],
  [/terapia|rehabilit|fisico|movimiento|dolor/, Activity],
];

const fallbackIcons: LucideIcon[] = [Stethoscope, HeartPulse, ClipboardList, ShieldCheck];

function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

/** Icon for an item by its title; `index` rotates the fallback so a grid does not repeat one. */
export function iconFor(title: string, index = 0): LucideIcon {
  const text = normalize(title);
  const match = keywordIcons.find(([pattern]) => pattern.test(text));
  return match ? match[1] : fallbackIcons[index % fallbackIcons.length];
}
