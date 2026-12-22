import { Mail } from "lucide-react";

import { SectionHeader } from "@/components/section-header";
import { contact } from "@/data";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="animate-reveal space-y-6">
        <div>
          <SectionHeader id="contact-title" title={contact.title} />
        </div>

        <p className="max-w-xl text-base leading-relaxed">
          {contact.description}
        </p>

        <div className="space-y-4 pt-4 text-base">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-3 text-text-primary transition-colors hover:text-primary"
          >
            <div
              aria-hidden="true"
              className="rounded-md border border-border bg-surface-raised p-2 text-primary"
            >
              <Mail className="h-4 w-4" />
            </div>
            <span>{contact.email}</span>
          </a>
          <a
            href={contact.linkedIn.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-text-primary transition-colors hover:text-primary"
          >
            <div
              aria-hidden="true"
              className="rounded-md border border-border bg-surface-raised p-2 text-primary"
            >
              <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d={contact.linkedIn.icon} />
              </svg>
            </div>
            <span>{contact.linkedIn.label}</span>
            <span className="sr-only">(abrir en nueva ventana)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
