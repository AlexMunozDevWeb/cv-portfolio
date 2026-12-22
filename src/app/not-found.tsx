import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Página no encontrada | Alex Muñoz",
  description: "La página que buscas no existe o ha cambiado de dirección.",
  alternates: { canonical: null },
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-start justify-center gap-6 px-6 md:px-16"
    >
      <p className="font-mono text-sm tracking-widest text-primary">
        ERROR 404
      </p>
      <h1 className="text-4xl font-extrabold tracking-tight text-text-primary md:text-6xl">
        Página no encontrada
      </h1>
      <p className="max-w-md leading-relaxed text-on-surface-variant">
        La página que buscas no existe o ha cambiado de dirección.
      </p>
      <Link href="/" className={buttonVariants()}>
        Volver al inicio
      </Link>
    </main>
  );
}
