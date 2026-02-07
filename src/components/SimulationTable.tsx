import { motion } from "framer-motion";

const rows = [
  { salario: "R$ 1.518,00", descontos: "R$ 113,85", liquido: "R$ 1.404,15", disponivel: "R$ 491,45" },
  { salario: "R$ 3.036,00", descontos: "R$ 283,94", liquido: "R$ 2.752,06", disponivel: "R$ 963,22" },
  { salario: "R$ 4.554,00", descontos: "R$ 695,71", liquido: "R$ 3.858,29", disponivel: "R$ 1.350,40" },
];

const SimulationTable = () => (
  <section className="bg-background py-16 md:py-24">
    <div className="container max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-black text-foreground text-center mb-4">
          Qual valor máximo posso contratar?
        </h2>
        <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
          Os trabalhadores CLT têm uma margem de até 35% do salário líquido. Veja exemplos:
        </p>

        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-3 text-left font-bold">Salário Bruto</th>
                <th className="px-4 py-3 text-left font-bold">Descontos</th>
                <th className="px-4 py-3 text-left font-bold">Salário Líquido</th>
                <th className="px-4 py-3 text-left font-bold">Valor Disponível*</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-secondary" : ""}>
                  <td className="px-4 py-3 font-semibold">{r.salario}</td>
                  <td className="px-4 py-3">{r.descontos}</td>
                  <td className="px-4 py-3">{r.liquido}</td>
                  <td className="px-4 py-3 text-accent font-bold">{r.disponivel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs text-muted-foreground mt-4 text-center">
          *Os descontos podem variar. Simule para receber uma proposta baseada no seu perfil.
        </p>
      </motion.div>
    </div>
  </section>
);

export default SimulationTable;
