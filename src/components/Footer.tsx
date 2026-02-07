const Footer = () => (
  <footer className="bg-foreground py-10">
    <div className="container text-center">
      <p className="text-background font-heading font-black text-2xl mb-4">BMS PROMOTORA</p>
      <p className="text-background/60 text-xs max-w-3xl mx-auto leading-relaxed">
        *Exclusivo para clientes que possuam contrato de trabalho ativo regido pela CLT. Tempo mínimo de vínculo: 12 meses. Idade mínima: 20 anos. Valor mínimo: R$200,00. Valor máximo: R$50.000,00. Prazo máximo: 36 parcelas. Parcela mínima: R$10,00. Documentos: RG ou CNH.
      </p>
      <p className="text-background/40 text-xs mt-6">
        © {new Date().getFullYear()} BMS Promotora. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
