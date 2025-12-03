import { Target, Eye, Heart, Calendar, Award, Users } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Missão",
      description:
        "Oferecer materiais de qualidade com excelência no atendimento, proporcionando soluções completas para construção civil, indústria e consumidor final.",
    },
    {
      icon: Eye,
      title: "Visão",
      description:
        "Ser referência no mercado de materiais elétricos e hidráulicos em Guarulhos e região, reconhecida pela qualidade e confiança.",
    },
    {
      icon: Heart,
      title: "Valores",
      description:
        "Compromisso, honestidade, respeito ao cliente e busca constante pela excelência em tudo que fazemos.",
    },
  ];

  const highlights = [
    {
      icon: Calendar,
      title: "Desde 2012",
      description: "Fundada em 11/11/2012",
    },
    {
      icon: Award,
      title: "Qualidade garantida",
      description: "Produtos das melhores marcas",
    },
    {
      icon: Users,
      title: "Atendimento especializado",
      description: "Equipe qualificada",
    },
  ];

  return (
    <section id="sobre" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16 px-4 sm:px-0">
          <span className="inline-block text-primary font-heading font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">
            Quem somos
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Sobre a ELÉTRICA MANIA
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Estamos no mercado há mais de 10 anos, atuando no segmento de
            materiais elétricos, hidráulicos, ferragens e iluminação para
            construção civil, indústria e consumidor final.
          </p>
        </div>

        {/* History */}
        <div className="bg-background rounded-xl sm:rounded-2xl p-5 sm:p-8 md:p-12 shadow-custom-md mb-10 sm:mb-12 md:mb-16">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 items-center">
            <div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-3 sm:mb-4">
                Nossa história
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-3 sm:mb-4">
                Fundada em 11 de novembro de 2012, a ELÉTRICA MANIA nasceu com o
                propósito de oferecer materiais de qualidade para o mercado de
                construção civil e industrial de Guarulhos e região.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Atuamos na revenda de materiais elétricos, hidráulicos, ferragens,
                material de escritório, papelaria, bazar, iluminação, informática
                e ferramentas em geral, sempre com foco na satisfação do cliente.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:gap-4">
              {highlights.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 sm:gap-4 bg-secondary p-3 sm:p-4 rounded-lg sm:rounded-xl"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground text-sm sm:text-base">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-background p-5 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-custom-sm hover:shadow-custom-md transition-shadow group"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 gradient-primary rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                <value.icon className="w-6 h-6 sm:w-7 sm:h-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-foreground mb-2 sm:mb-3">
                {value.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
