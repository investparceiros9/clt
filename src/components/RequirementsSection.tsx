import { motion } from "framer-motion";

const professions = [
  "CAMINHONEIROS", "ENFERMEIROS", "FRENTISTAS",
  "ATENDENTES E RECEPCIONISTAS", "VENDEDORES", "COZINHEIROS",
  "PORTEIROS E VIGILANTES", "TRABALHADORES DOMÉSTICOS", "E MUITO MAIS!"
];

const RequirementsSection = () => (
  <section className="bg-primary py-16 md:py-24">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-black text-primary-foreground mb-6">
          Quem pode solicitar o Consignado CLT na BMS Promotora?
        </h2>
        <p className="text-primary-foreground/80 text-lg">
          Os trabalhadores que possuem <strong>contrato de trabalho ativo na CTPS Digital</strong>,
          estão <strong>registrados no eSocial</strong> e têm <strong>mais de um ano de experiência na carteira.</strong>
        </p>
      </motion.div>

      <p className="text-primary-foreground/70 text-center mb-8 text-sm font-semibold uppercase tracking-wider">
        Veja algumas profissões que já estão aproveitando:
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {professions.map((p, i) => (
          <motion.div
            key={p}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-xl px-4 py-3 text-center"
          >
            <p className="text-primary-foreground text-sm font-bold">{p}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default RequirementsSection;
