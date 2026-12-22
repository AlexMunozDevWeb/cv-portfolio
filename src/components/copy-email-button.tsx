"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

import { Button } from "@/components/ui/button";

type Status = "idle" | "copied" | "error";

const labels: Record<Status, string> = {
  idle: "Copiar email",
  copied: "Email copiado",
  error: "No se pudo copiar",
};

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const Icon = status === "copied" ? Check : Copy;

  return (
    <>
      <Button type="button" variant="secondary" onClick={copyEmail}>
        <Icon className="h-4 w-4" />
        {labels[status]}
      </Button>
      {/* Anuncia el resultado a los lectores de pantalla */}
      <span role="status" className="sr-only">
        {status === "idle" ? "" : labels[status]}
      </span>
    </>
  );
}
