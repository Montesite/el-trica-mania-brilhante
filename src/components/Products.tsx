import {
  Zap,
  Droplets,
  Wrench,
  Lightbulb,
  Monitor,
  Hammer,
  Briefcase,
  ShoppingBag,
} from "lucide-react";

const Products = () => {
  const categories = [
    {
      icon: Zap,
      title: "Materiais elétricos",
      description:
        "Fios, cabos, disjuntores, tomadas, interruptores, quadros de distribuição e muito mais.",
      color: "bg-primary",
    },
    {
      icon: Droplets,
      title: "Materiais hidráulicos",
      description:
        "Tubos, conexões, registros, válvulas, torneiras e acessórios hidráulicos em geral.",
      color: "bg-accent",
    },
    {
      icon: Lightbulb,
      title: "Iluminação",
      description:
        "Lâmpadas LED, luminárias, spots, refletores e soluções de iluminação residencial e comercial.",
      color: "bg-primary",
    },
    {
      icon: Wrench,
      title: "Ferragens",
      description:
        "Parafusos, porcas, arruelas, dobradiças, fechaduras e ferragens diversas.",
      color: "bg-accent",
    },
    {
      icon: Hammer,
      title: "Ferramentas",
      description:
        "Ferramentas manuais e elétricas para profissionais e uso doméstico.",
      color: "bg-primary",
    },
    {
      icon: Monitor,
      title: "Informática",
      description:
        "Cabos, adaptadores, acessórios de informática e eletrônicos em geral.",
      color: "bg-accent",
    },
    {
      icon: Briefcase,
      title: "Material de escritório",
      description:
        "Papelaria, materiais de escritório e suprimentos para o dia a dia.",
      color: "bg-primary",
    },
    {
      icon: ShoppingBag,
      title: "Bazar",
      description:
        "Utilidades domésticas e produtos variados para seu lar e empresa.",
      color: "bg-accent",
    },
  ];

  return (
    <section id="produtos" className="section-padding bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-primary font-heading font-semibold text-sm uppercase tracking-wider mb-4">
            O que oferecemos
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
            Nossos produtos
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Trabalhamos com uma ampla variedade de produtos para atender todas as
            suas necessidades em construção, reforma e manutenção.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-muted hover:bg-secondary p-6 rounded-2xl transition-all duration-300 hover:shadow-custom-md"
            >
              <div
                className={`w-14 h-14 ${category.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
              >
                <category.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-heading font-bold text-foreground mb-2">
                {category.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {category.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-secondary rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Entre em contato conosco! Nossa equipe está pronta para ajudar você
              a encontrar os materiais ideais para seu projeto.
            </p>
            <a
              href="https://wa.me/5511999999999"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-heading font-semibold hover:bg-primary-dark transition-colors shadow-custom-sm hover:shadow-custom-md"
            >
              <Zap className="w-5 h-5" />
              Falar com especialista
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
