import { Link } from "react-router-dom";
import { ShoppingBag, ExternalLink, Sparkles } from "lucide-react";

const VitrineSection = () => {
  return (
    <section id="vitrine" className="section-padding bg-secondary">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-primary font-heading font-semibold text-sm uppercase tracking-wider mb-4">
            Loja online
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
            Conheça nossa vitrine virtual
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Navegue pelos nossos produtos disponíveis, confira preços e faça seu
            pedido de forma rápida e prática.
          </p>
        </div>

        {/* CTA Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-background rounded-3xl p-8 md:p-12 shadow-custom-lg relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              {/* Icon */}
              <div className="w-24 h-24 md:w-32 md:h-32 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-custom-md">
                <ShoppingBag className="w-12 h-12 md:w-16 md:h-16 text-primary-foreground" />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-3 py-1 rounded-full text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4" />
                  Novidade
                </div>
                <h3 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-4">
                  Vitrine de produtos
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Acesse nossa vitrine virtual e encontre materiais elétricos,
                  hidráulicos, ferragens, iluminação e muito mais. Tudo em um só
                  lugar para facilitar suas compras.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <Link
                    to="/vitrine"
                    className="inline-flex items-center justify-center gap-2 gradient-accent text-accent-foreground px-8 py-4 rounded-xl font-heading font-bold text-lg hover:opacity-90 transition-opacity shadow-glow"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    Acessar vitrine
                  </Link>
                  <a
                    href="https://wa.me/5511999999999"
                    className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-heading font-semibold hover:bg-primary-dark transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Fazer pedido
                  </a>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 mt-10 pt-10 border-t border-border">
              {[
                { label: "Catálogo completo", icon: "📦" },
                { label: "Preços atualizados", icon: "💰" },
                { label: "Fácil navegação", icon: "🔍" },
                { label: "Pedido rápido", icon: "⚡" },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <span className="text-2xl mb-2 block">{feature.icon}</span>
                  <p className="text-sm font-medium text-muted-foreground">
                    {feature.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VitrineSection;
