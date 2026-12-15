import { contact } from "@/config/site";

type WhatsappMessage = { portfolioName: string; packageName?: string };

/** wa.me link of the appointments line with a prefilled, URL-encoded message. */
export function whatsappHref({ portfolioName, packageName }: WhatsappMessage) {
  const message = packageName
    ? `Hola, me interesa el paquete ${packageName} del portafolio ${portfolioName}. ¿Me pueden dar más información?`
    : `Hola, me interesa el portafolio ${portfolioName}. ¿Me pueden dar más información?`;
  return `${contact.whatsappAppointments.href}?text=${encodeURIComponent(message)}`;
}
