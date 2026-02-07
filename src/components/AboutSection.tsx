import { motion } from "framer-motion";

const stats = [
  { value: "+1.000", label: "Clientes atendidos" },
  { value: "100%", label: "Digital" },
  { value: "36x", label: "Parcelas" },
];

const AboutSection = () => (
  <section className="bg-primary py-16 md:py-24">
    <div className="container text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-black text-primary-foreground mb-4">
          Por que escolher a BMS Promotora?
        </h2>
        <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-12">
          Somos especialistas em crédito consignado. Nossa missão é oferecer as melhores soluções financeiras com transparência, segurança e agilidade.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-5xl font-black text-primary-foreground">{s.value}</p>
              <p className="text-primary-foreground/70 text-sm mt-1 font-semibold">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
