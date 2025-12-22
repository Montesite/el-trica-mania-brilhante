import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      content: "Av. Brigadeiro Faroa Lima, 554",
      subtitle: "Bairro Cocaia, Guarulhos - CEP 07130-000",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "cesarmessias.gcg@gmail.com",
      link: "mailto:cesarmessias.gcg@gmail.com",
    },
    {
      icon: Clock,
      title: "Horário de funcionamento",
      content: "Segunda a Sexta: 8h às 17h",
      subtitle: "Sábado, Domingo e Feriados: Fechado",
    },
    {
      icon: Facebook,
      title: "Facebook",
      content: "Elétrica Mania",
      link: "https://www.facebook.com/people/Eletrica-Mania/100064391670611/",
    },
    {
      icon: Instagram,
      title: "Instagram",
      content: "@eletrica_mania",
      link: "https://www.instagram.com/eletrica_mania/",
    },
  ];

  return (
    <section id="contato" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-muted">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 md:mb-16 px-4 sm:px-0">
          <span className="inline-block text-primary font-heading font-semibold text-xs sm:text-sm uppercase tracking-wider mb-3 sm:mb-4">
            Fale conosco
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 sm:mb-6">
            Entre em contato
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Estamos à disposição para atender você. Entre em contato e tire suas
            dúvidas ou solicite um orçamento.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          {/* Contact Info */}
          <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="flex items-start gap-3 sm:gap-4 bg-background p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl shadow-custom-sm"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                  <info.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-heading font-semibold text-foreground mb-1 text-sm sm:text-base">
                    {info.title}
                  </h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-primary hover:text-primary-dark transition-colors font-medium text-sm sm:text-base break-all"
                      target={info.link.startsWith("http") ? "_blank" : undefined}
                      rel={
                        info.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {info.content}
                    </a>
                  ) : (
                    <p className="text-foreground font-medium text-sm sm:text-base">{info.content}</p>
                  )}
                  {info.subtitle && (
                    <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                      {info.subtitle}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Card */}
          <div className="bg-background rounded-xl sm:rounded-2xl p-5 sm:p-8 md:p-10 shadow-custom-md order-1 lg:order-2">
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 gradient-accent rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <Phone className="w-8 h-8 sm:w-10 sm:h-10 text-accent-foreground" />
              </div>
              <h3 className="text-xl sm:text-2xl font-heading font-bold text-foreground mb-3 sm:mb-4">
                Solicite seu orçamento
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
                Fale diretamente com nossa equipe pelo WhatsApp. Atendimento
                rápido e personalizado para suas necessidades.
              </p>
              <a
                href="https://wa.me/5511999999999"
                className="inline-flex items-center justify-center gap-2 sm:gap-3 gradient-accent text-accent-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-heading font-bold text-base sm:text-lg hover:opacity-90 transition-opacity shadow-glow w-full"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
