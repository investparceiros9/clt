import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  { q: "Quais são os documentos aceitos para contratação?", a: "Aceitamos a Carteira de Identidade (RG) e a Carteira de Motorista (CNH)." },
  { q: "O que é margem consignável?", a: "É o valor máximo do seu salário que pode ser comprometido com as parcelas do empréstimo. Fazemos a Reserva de Margem para garantir que a operação seja aprovada com segurança." },
  { q: "Este tipo de empréstimo é seguro?", a: "Sim, totalmente. Ele é amparado pela Lei 10.820, que regulamenta o crédito consignado para trabalhadores do setor privado." },
  { q: "O que acontece se eu for demitido?", a: "A lei prevê que um percentual das suas verbas rescisórias (como multa do FGTS e aviso prévio) seja utilizado para abater ou quitar o saldo devedor." },
  { q: "Quanto tempo demora para o dinheiro cair na conta?", a: "Após a aprovação da proposta e confirmação da averbação, o valor costuma ser liberado em até 2 dias úteis." },
  { q: "Posso contratar novamente?", a: "Sim! Você pode avaliar a possibilidade de uma nova contratação. Basta iniciar a simulação novamente pelo WhatsApp." },
];

const FAQSection = () => (
  <section className="bg-muted py-16 md:py-24">
    <div className="container max-w-3xl">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-black text-foreground text-center mb-12"
      >
        Perguntas Frequentes
      </motion.h2>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem
            key={i}
            value={`faq-${i}`}
            className="bg-card rounded-xl border px-6 shadow-sm"
          >
            <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pb-5">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQSection;
