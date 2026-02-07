import { motion } from "framer-motion";
import { MessageCircle, FileCheck, Wallet } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5511999999999?text=Olá! Gostaria de simular meu empréstimo consignado.";

const steps = [
  { icon: FileCheck, title: "DESCONTO EM FOLHA", desc: "As parcelas são descontadas diretamente do seu salário. Sem boletos, sem preocupação com a data de vencimento." },
  { icon: MessageCircle, title: "APROVAÇÃO FACILITADA", desc: "Uma ótima alternativa para conseguir crédito rápido, mesmo se o seu nome estiver com restrições. Basta ter um ano de carteira assinada." },
  { icon: Wallet, title: "DINHEIRO PARA O QUE IMPORTA", desc: "Use como quiser: quitar dívidas, realizar um sonho ou lidar com uma emergência." },
];

const HowItWorksSection = () => (
  <section className="bg-muted py-16 md:py-24">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4">
          Como funciona o Consignado Privado?
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          O Consignado Privado é a solução ideal para você que trabalha com carteira assinada. Realize seus planos sem burocracia e com praticidade.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {steps.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-5">
              <s.icon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-bold text-foreground text-lg mb-3">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12">
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-accent text-accent-foreground font-bold text-lg px-8 py-4 rounded-lg hover:opacity-90 transition-opacity shadow-lg"
        >
          <MessageCircle className="h-6 w-6" />
          SIMULAR SEU EMPRÉSTIMO AGORA
        </a>
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
