import Link from "next/link";

import { footerData } from "@/data";

export function Footer() {
  return (
    <footer
      aria-label="Pie de página"
      className="mb-15 border-t border-border py-8 md:mb-0"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-16">
        {/* Copyright / Info */}
        <div className="text-sm text-text-muted">
          <p>{footerData.copyright}</p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-6">
          {footerData.links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-text-muted transition-colors hover:text-primary"
            >
              <svg
                className="h-4 w-4 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={link.icon} />
              </svg>
              <span>{link.label}</span>
              <span className="sr-only">(abrir en nueva ventana)</span>
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
