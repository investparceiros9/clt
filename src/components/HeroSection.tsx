import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const WHATSAPP_LINK = "https://wa.me/5511999999999?text=Olá! Gostaria de simular meu empréstimo consignado.";

const badges = [
  { title: "ATÉ 35%", subtitle: "DO SALÁRIO", desc: "Margem disponível para empréstimo" },
  { title: "TAXAS", subtitle: "REDUZIDAS", desc: "Menores que outras modalidades" },
  { title: "100%", subtitle: "DIGITAL", desc: "Contratação completa pelo WhatsApp" },
];

const HeroSection = () => (
  <section className="relative bg-background overflow-hidden">
    <div className="container py-12 md:py-20">
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight text-foreground">
              EMPRÉSTIMO CONSIGNADO CLT:
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-primary mt-2">
              O CRÉDITO DO TRABALHADOR!
            </p>
          </div>

          <p className="text-lg text-muted-foreground max-w-lg">
            Crédito seguro, contratação simples através do WhatsApp e pagamento em até 36x!
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-accent text-accent-foreground font-bold text-lg px-8 py-4 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
          >
            <MessageCircle className="h-6 w-6" />
            SIMULAR NO WHATSAPP AGORA
          </a>

          <p className="text-sm text-muted-foreground">Consulte as condições*</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          <img
            src={heroImage}
            alt="Mulher segurando celular e sorrindo"
            className="w-full h-auto rounded-2xl"
          />
          <div className="absolute -bottom-4 -left-4 md:bottom-4 md:left-4 flex flex-col gap-3">
            {badges.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}
                className="bg-primary text-primary-foreground rounded-xl px-4 py-3 shadow-lg max-w-[200px]"
              >
                <p className="text-sm font-black leading-tight">
                  {b.title} <span className="block">{b.subtitle}</span>
                </p>
                <p className="text-xs opacity-80 mt-1">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
