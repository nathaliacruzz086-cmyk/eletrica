"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LeadWhatsAppProps {
  message?: string;
  label?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}

export function LeadWhatsApp({ 
  message = "Olá! Gostaria de saber mais sobre o material da Jornada Elétrica.",
  label = "FALAR COM A EQUIPE",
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
        "font-bold transition-all hover:scale-105 neon-glow-yellow uppercase tracking-tight",
        variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "",
        className
      )}
      size="lg"
    >
      <MessageCircle className="mr-2 h-5 w-5" />
      {label}
    </Button>
  );
}
