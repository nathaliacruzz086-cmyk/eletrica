
"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function LeadWhatsApp({ 
  message = "Olá! Gostaria de saber mais sobre o treinamento VoltMaster.",
  variant = "primary" 
}: { 
  message?: string;
  variant?: "primary" | "secondary" | "outline";
}) {
  const WHATSAPP_NUMBER = "5511999999999"; // Example placeholder
  
  const handleContact = () => {
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  return (
    <Button 
      onClick={handleContact}
      className={`font-bold transition-all hover:scale-105 neon-glow-yellow ${variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}`}
      size="lg"
    >
      <MessageCircle className="mr-2 h-5 w-5" />
      FALAR COM ESPECIALISTA
    </Button>
  );
}
