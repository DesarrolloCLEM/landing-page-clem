import { ChevronRight, Siren, X } from "lucide-react";

import { buttonVariants, ExternalLink, SocialIcon } from "@/components/ui";
import { contact, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

const PANEL_ID = "whatsapp-chat";

// Each topic opens WhatsApp with its message already written.
const topics = [
  { label: "Agendar una cita", message: "Hola, quiero agendar una cita." },
  {
    label: "Paquetes integrales",
    message: "Hola, quiero información sobre los paquetes integrales.",
  },
  { label: "Otra consulta", message: "Hola, tengo una consulta." },
];

const chatHref = (message: string) =>
  `${contact.whatsapp.href}?text=${encodeURIComponent(message)}`;

/**
 * Floating chat bubble of the public site. The panel is a native popover: the browser handles
 * opening, Escape, clicks outside and focus return, so it ships no client JavaScript.
 */
export function WhatsAppChat() {
  return (
    <div className="print:hidden">
      <button
        type="button"
        popoverTarget={PANEL_ID}
        aria-label="Abrir chat de WhatsApp"
        className="fixed right-4 bottom-4 z-30 inline-flex size-14 cursor-pointer items-center justify-center rounded-full bg-health-strong text-white shadow-card-hover transition-transform hover:scale-105 motion-reduce:transition-none sm:right-6 sm:bottom-6"
      >
        <SocialIcon network="whatsapp" className="size-7" />
      </button>

      <div
        id={PANEL_ID}
        popover="auto"
        role="dialog"
        aria-labelledby={`${PANEL_ID}-title`}
        className="fixed inset-auto right-4 bottom-22 m-0 max-h-[calc(100dvh-7rem)] w-[min(22rem,calc(100vw-2rem))] overflow-y-auto rounded-3xl border border-border bg-white p-0 text-ink shadow-card-hover motion-safe:transition-[opacity,translate] motion-safe:duration-200 sm:right-6 sm:bottom-24 motion-safe:starting:open:translate-y-3 motion-safe:starting:open:opacity-0"
      >
        <div className="flex items-center gap-3 bg-health-strong p-4 text-white">
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white/15">
            <SocialIcon network="whatsapp" className="size-6" />
          </span>
          <div className="flex-1">
            <p id={`${PANEL_ID}-title`} className="font-heading font-bold">
              {siteConfig.name}
            </p>
            <p className="text-sm">WhatsApp {contact.whatsapp.label}</p>
          </div>
          <button
            type="button"
            popoverTarget={PANEL_ID}
            popoverTargetAction="hide"
            aria-label="Cerrar chat"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-white"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4 bg-surface p-4">
          <p className="w-fit max-w-[90%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-card">
            Hola, ¿en qué podemos ayudarte?
          </p>
          <ul className="flex flex-col gap-2">
            {topics.map((topic) => (
              <li key={topic.label}>
                <ExternalLink
                  href={chatHref(topic.message)}
                  className="flex min-h-11 items-center justify-between gap-2 rounded-2xl border border-health-strong/30 bg-white px-4 font-semibold text-health-strong transition-colors hover:bg-health-50"
                >
                  {topic.label}
                  <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 p-4">
          <ExternalLink
            href={contact.whatsapp.href}
            className={cn(buttonVariants(), "w-full bg-health-strong hover:bg-health-strong/90")}
          >
            <SocialIcon network="whatsapp" />
            Abrir chat
          </ExternalLink>
          <a
            href={contact.emergencyPhone.href}
            className="flex min-h-11 items-center gap-2 text-sm font-semibold text-emergency-strong hover:underline"
          >
            <Siren aria-hidden="true" className="size-5 shrink-0" />
            ¿Es una urgencia? Llama al {contact.emergencyPhone.label}
          </a>
        </div>
      </div>
    </div>
  );
}
