import { Mail } from "lucide-react";

import { contact } from "@/data";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-outline-variant/20 py-12 md:py-24"
    >
      <div className="animate-reveal space-y-6">
        <div>
          <h2
            id="contact-title"
            className="text-3xl font-bold tracking-tight text-text-primary"
          >
            {contact.title}
          </h2>
        </div>

        <p className="max-w-md font-sans text-sm leading-relaxed text-on-surface-variant/80">
          {contact.description}
        </p>

        <div className="space-y-4 pt-4 font-mono text-sm">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-3 text-on-surface-variant transition-colors hover:text-primary"
          >
            <div
              aria-hidden="true"
              className="rounded border border-outline-variant/30 bg-surface-container p-2 text-primary"
            >
              <Mail className="h-4 w-4" />
            </div>
            <span>{contact.email}</span>
          </a>
          <a
            href={contact.linkedIn.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 text-on-surface-variant transition-colors hover:text-primary"
          >
            <div
              aria-hidden="true"
              className="rounded border border-outline-variant/30 bg-surface-container p-2 text-primary"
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
