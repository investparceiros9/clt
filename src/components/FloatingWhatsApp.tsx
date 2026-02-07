import { MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5511999999999?text=Olá! Gostaria de simular meu empréstimo consignado.";

const FloatingWhatsApp = () => (
  <a
    href={WHATSAPP_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-accent text-accent-foreground rounded-full p-4 shadow-lg hover:scale-110 transition-transform animate-float"
    aria-label="Fale conosco no WhatsApp"
  >
    <MessageCircle className="h-7 w-7" />
  </a>
);

export default FloatingWhatsApp;
