import { motion } from "framer-motion";
import { Check } from "lucide-react";

const advantages = [
  "Liberado para negativados",
  "Parcele em até 36x",
  "Valor disponível de até 35% do salário",
  "Contratação 100% pelo WhatsApp",
  "Não precisa ter conta em banco específico",
  "Não precisa ter saldo disponível no FGTS",
];

const AdvantagesSection = () => (
  <section className="bg-background py-16 md:py-24">
    <div className="container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-black text-foreground text-center mb-12"
      >
        QUAIS SÃO AS VANTAGENS?
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {advantages.map((adv, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-3 bg-secondary rounded-xl p-5 shadow-sm"
          >
            <div className="bg-accent rounded-full p-1 flex-shrink-0 mt-0.5">
              <Check className="h-4 w-4 text-accent-foreground" />
            </div>
            <p className="text-foreground font-semibold">{adv}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 max-w-4xl mx-auto"
      >
        <h3 className="text-xl md:text-2xl font-bold text-foreground text-center mb-8">
          <span className="text-primary">O melhor:</span> a taxa de juros do consignado privado é mais baixa que o empréstimo pessoal!
        </h3>

        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-3 text-left font-bold">Modalidade</th>
                <th className="px-4 py-3 text-left font-bold">Taxa média</th>
                <th className="px-4 py-3 text-left font-bold">Facilidade</th>
                <th className="px-4 py-3 text-left font-bold">Negativados?</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-secondary">
                <td className="px-4 py-3 font-bold text-primary">Consignado CLT BMS</td>
                <td className="px-4 py-3 text-accent font-semibold">Mais baixa</td>
                <td className="px-4 py-3">Desconto em folha</td>
                <td className="px-4 py-3 text-accent font-semibold">Sim, aceita</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-semibold">Empréstimo pessoal</td>
                <td className="px-4 py-3 text-destructive">Alta (até 9% a.m.)</td>
                <td className="px-4 py-3">Boleto bancário</td>
                <td className="px-4 py-3 text-destructive">Difícil aprovação</td>
              </tr>
              <tr className="bg-secondary">
                <td className="px-4 py-3 font-semibold">Cheque especial</td>
                <td className="px-4 py-3 text-destructive">Altíssima</td>
                <td className="px-4 py-3">Débito em conta</td>
                <td className="px-4 py-3 text-destructive">Não aceita</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  </section>
);

export default AdvantagesSection;
