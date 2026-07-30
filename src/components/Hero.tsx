import { Link } from "react-router-dom";
import { Zap, ArrowRight, ShoppingBag } from "lucide-react";
import logo from "@/assets/logo-eletrica-mania.webp";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center gradient-hero pt-24 sm:pt-28 md:pt-32 lg:pt-40 pb-12 sm:pb-16 md:pb-20 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-5 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-primary-light rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-slide-up order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium text-xs sm:text-sm mb-4 sm:mb-6">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Há mais de 10 anos no mercado
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-primary-foreground mb-4 sm:mb-6 leading-tight">
              ELÉTRICA MANIA
            </h1>

            <h2 className="text-lg sm:text-xl md:text-2xl text-primary-foreground/90 mb-6 sm:mb-8 leading-relaxed font-body px-4 sm:px-0">
              Sua revenda especializada em materiais elétricos, hidráulicos,
              automação, ferragens e iluminação em Guarulhos - São Paulo.
            </h2>

            <p className="text-base sm:text-lg text-primary-foreground/70 mb-6 sm:mb-8 italic font-heading">
              "Hei de vencer"
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start px-4 sm:px-0">
              <a
                href="https://wa.me/5511998894090"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-heading font-bold text-base sm:text-lg hover:bg-accent-dark transition-all shadow-glow hover:shadow-lg"
              >
                Fale conosco
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <Link
                to="/vitrine"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-heading font-bold text-base sm:text-lg hover:bg-primary-foreground/90 transition-all"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                Ver vitrine
              </Link>
              <a
                href="#produtos"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/30 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-heading font-semibold text-base sm:text-lg hover:bg-primary-foreground/20 hover:border-primary-foreground/50 transition-all"
              >
                Nossos produtos
              </a>
            </div>
          </div>

          {/* Logo/Image */}
          <div className="flex justify-center lg:justify-end animate-scale-in order-1 lg:order-2 mb-6 lg:mb-0">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/30 rounded-2xl sm:rounded-3xl blur-2xl transform rotate-6" />
              <div className="relative bg-background p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-custom-lg">
                <img
                  src={logo}
                  alt="ELÉTRICA MANIA - Materiais Elétricos"
                  className="w-40 sm:w-56 md:w-64 lg:w-80 h-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-10 sm:mt-12 md:mt-16 pt-8 sm:pt-12 md:pt-16 border-t border-primary-foreground/20">
          {[
            { number: "10+", label: "Anos de experiência" },
            { number: "1000+", label: "Clientes atendidos" },
            { number: "5000+", label: "Produtos disponíveis" },
            { number: "100%", label: "Comprometimento" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <p className="text-2xl sm:text-3xl md:text-4xl font-heading font-extrabold text-accent mb-1 sm:mb-2">
                {stat.number}
              </p>
              <p className="text-xs sm:text-sm md:text-base text-primary-foreground/70 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
