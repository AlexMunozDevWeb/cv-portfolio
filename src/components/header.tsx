"use client";

import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { hero, navItems } from "@/data";
import Link from "next/link";
import { useScrollSpy } from "@/lib/hooks/use-scroll-spy";

const sectionIds = navItems.map((item) => item.id);
// En escritorio, el nombre lleva al inicio y Contacto se muestra como botón.
const desktopItems = navItems.filter(
  (item) => item.id !== "hero" && item.id !== "contact"
);
const mobileItems = navItems.filter((item) => item.mobile);

// En móvil, una sección sin opción propia marca la opción anterior del menú.
function getActiveMobileId(activeSection: string) {
  const index = sectionIds.indexOf(activeSection);
  return navItems.slice(0, index + 1).findLast((item) => item.mobile)?.id;
}

export function Header() {
  const { activeSection, scrolled } = useScrollSpy(sectionIds);
  const activeMobileId = getActiveMobileId(activeSection);

  return (
    <>
      {/* Top Desktop Navigation */}
      <header
        className={`fixed top-0 right-0 left-0 z-50 hidden border-b transition-colors duration-300 md:block ${
          scrolled
            ? "border-border bg-background/85 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 md:px-16"
        >
          <Link
            href="#hero"
            className="py-2 font-semibold tracking-tight text-text-primary transition-colors hover:text-primary"
          >
            {hero.name}
          </Link>

          <div className="flex items-center gap-5 lg:gap-8">
            {desktopItems.map(({ id, label }) => {
              const isActive = activeSection === id;
              return (
                <Link
                  key={id}
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors ${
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
            <Link
              href="#contact"
              className={buttonVariants({ variant: "secondary", size: "sm" })}
            >
              <Mail className="h-4 w-4" />
              Contacto
            </Link>
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Navigation Bar*/}
      <nav
        aria-label="Navegación móvil"
        className="fixed right-0 bottom-0 left-0 z-50 grid grid-cols-4 border-t border-border bg-surface/95 backdrop-blur-lg md:hidden"
      >
        {mobileItems.map(({ id, label, icon: Icon }) => {
          const isActive = activeMobileId === id;
          return (
            <Link
              key={id}
              href={`#${id}`}
              aria-current={isActive ? "true" : undefined}
              className={`flex h-15 flex-col items-center justify-center gap-1 text-xs font-medium ${
                isActive ? "text-primary" : "text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
