"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LeadWhatsAppProps {
  message?: string;
  label?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

export function LeadWhatsApp({ 
  message = "Olá! Quero receber o material técnico da Jornada Elétrica primeiro e pagar depois conforme anunciado.",
  label = "QUERO RECEBER O MATERIAL",
  variant = "primary",
  className
}: LeadWhatsAppProps) {
  const WHATSAPP_NUMBER = "5511999999999"; // Placeholder
  
  const handleContact = () => {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  return (
    <Button 
      onClick={handleContact}
      className={cn(
        "font-bold transition-all hover:scale-105 neon-glow-green uppercase tracking-tight text-white py-6 md:py-7 px-8 md:px-12 text-lg md:text-xl",
        "bg-[hsl(var(--success-green))] hover:bg-[hsl(var(--success-green)/0.9)] border-none shadow-lg",
        className
      )}
      size="lg"
    >
      {label}
    </Button>
  );
}
