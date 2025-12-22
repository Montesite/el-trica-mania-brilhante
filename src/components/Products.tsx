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
    <section id="produtos" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16 px-4 sm:px-0">
          <span className="inline-block text-primary font-heading font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">
            O que oferecemos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Nossos produtos
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Trabalhamos com uma ampla variedade de produtos para atender todas as
            suas necessidades em construção, reforma e manutenção.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group bg-muted hover:bg-secondary p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl transition-all duration-300 hover:shadow-custom-md"
            >
              <div
                className={`w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 ${category.color} rounded-lg sm:rounded-xl flex items-center justify-center mb-3 sm:mb-4 md:mb-5 group-hover:scale-110 transition-transform`}
              >
                <category.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary-foreground" />
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-heading font-bold text-foreground mb-1.5 sm:mb-2">
                {category.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                {category.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-12 md:mt-16 text-center">
          <div className="bg-secondary rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-12">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-3 sm:mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-2xl mx-auto">
              Entre em contato conosco! Nossa equipe está pronta para ajudar você
              a encontrar os materiais ideais para seu projeto.
            </p>
            <a
              href="https://wa.me/5511998894090"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-heading font-semibold text-sm sm:text-base hover:bg-primary-dark transition-colors shadow-custom-sm hover:shadow-custom-md"
            >
              <Zap className="w-4 h-4 sm:w-5 sm:h-5" />
              Falar com especialista
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
