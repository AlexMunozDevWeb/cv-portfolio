"use client";

import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { navItems } from "@/data";
import Link from "next/link";
import { useScrollSpy } from "@/lib/hooks/use-scroll-spy";

const sectionIds = navItems.map((item) => item.id);
// En escritorio, Contacto se muestra como botón y no como enlace del menú.
const desktopItems = navItems.filter((item) => item.id !== "contact");

export function Header() {
  const { activeSection, scrolled } = useScrollSpy(sectionIds);

  return (
    <>
      {/* Top Desktop Navigation */}
      <header
        className={`fixed top-0 right-0 left-0 z-50 hidden transition-all duration-300 md:block ${
          scrolled
            ? "border-b border-border bg-background/85 py-3 backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-12 max-w-7xl items-center justify-between px-6 md:px-16"
        >
          {/* Desktop Nav Items */}
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {desktopItems.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <Link
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Action CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="#contact"
              className={buttonVariants({ variant: "primary", size: "sm" })}
            >
              <Mail className="h-4 w-4" />
              <span>Contacto</span>
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Navigation Bar*/}
      <nav
        aria-label="Navegación móvil"
        className="fixed right-0 bottom-0 left-0 z-50 flex items-center justify-around border-t border-border bg-surface/95 px-1 py-2 backdrop-blur-lg md:hidden"
      >
        {navItems.map(({ id, label, icon: Icon }) => (
          <Link
            key={id}
            href={`#${id}`}
            aria-current={activeSection === id ? "true" : undefined}
            className={`flex flex-col items-center gap-1 ${
              activeSection === id ? "text-primary" : "text-foreground"
            }`}
          >
            <Icon className="h-5 w-5" />
            <span className="text-xs tracking-tight">{label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
