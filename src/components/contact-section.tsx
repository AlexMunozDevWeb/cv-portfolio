import { Mail } from "lucide-react";

import { CopyEmailButton } from "@/components/copy-email-button";
import { SectionHeader } from "@/components/section-header";
import { buttonVariants } from "@/components/ui/button";
import { contact } from "@/data";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="animate-reveal rounded-xl border border-border bg-surface p-6 md:p-12">
        <SectionHeader id="contact-title" title={contact.title} />
        <p className="mt-4 max-w-xl leading-relaxed text-pretty md:text-lg">
          {contact.description}
        </p>
        <p className="mt-6 font-medium break-words text-text-primary md:text-xl">
          {contact.email}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${contact.email}`} className={buttonVariants()}>
            <Mail className="h-4 w-4" />
            Escríbeme
          </a>
          <CopyEmailButton email={contact.email} />
          <a
            href={contact.linkedIn.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "secondary" })}
          >
            <svg
              className="h-4 w-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d={contact.linkedIn.icon} />
            </svg>
            {contact.linkedIn.label}
            <span className="sr-only">(abrir en nueva ventana)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
