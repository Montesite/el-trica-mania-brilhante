import { Link } from "react-router-dom";
import { Zap, ArrowRight, ShoppingBag } from "lucide-react";
import logo from "@/assets/logo-eletrica-mania.jpg";

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center gradient-hero pt-32 md:pt-40 pb-20 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-light rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full font-medium text-sm mb-6">
              <Zap className="w-4 h-4" />
              Há mais de 10 anos no mercado
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-primary-foreground mb-6 leading-tight">
              ELÉTRICA MANIA
            </h1>

            <h2 className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed font-body">
              Sua revenda especializada em materiais elétricos, hidráulicos,
              automação, ferragens e iluminação em Guarulhos - São Paulo.
            </h2>

            <p className="text-lg text-primary-foreground/70 mb-8 italic font-heading">
              "Hei de vencer"
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="https://wa.me/5511999999999"
                className="inline-flex items-center justify-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-heading font-bold text-lg hover:bg-accent-dark transition-all shadow-glow hover:shadow-lg"
              >
                Fale conosco
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                to="/vitrine"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-8 py-4 rounded-lg font-heading font-bold text-lg hover:bg-primary-foreground/90 transition-all"
              >
                <ShoppingBag className="w-5 h-5" />
                Ver vitrine
              </Link>
              <a
                href="#produtos"
                className="inline-flex items-center justify-center gap-2 bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/30 px-8 py-4 rounded-lg font-heading font-semibold text-lg hover:bg-primary-foreground/20 hover:border-primary-foreground/50 transition-all"
              >
                Nossos produtos
              </a>
            </div>
          </div>

          {/* Logo/Image */}
          <div className="flex justify-center lg:justify-end animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/30 rounded-3xl blur-2xl transform rotate-6" />
              <div className="relative bg-background p-8 rounded-3xl shadow-custom-lg">
                <img
                  src={logo}
                  alt="ELÉTRICA MANIA - Materiais Elétricos"
                  className="w-64 md:w-80 h-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-primary-foreground/20">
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
              <p className="text-3xl md:text-4xl font-heading font-extrabold text-accent mb-2">
                {stat.number}
              </p>
              <p className="text-primary-foreground/70 font-medium">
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
