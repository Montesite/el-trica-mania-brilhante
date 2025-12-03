import { MapPin, Mail, Clock, Instagram, Zap } from "lucide-react";
import logo from "@/assets/logo-eletrica-mania.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & About */}
          <div className="lg:col-span-2">
            <img
              src={logo}
              alt="ELÉTRICA MANIA"
              className="h-16 w-auto mb-6 bg-background p-2 rounded-lg"
            />
            <p className="text-background/70 leading-relaxed mb-6 max-w-md">
              Há mais de 10 anos no mercado, a ELÉTRICA MANIA é sua revenda
              especializada em materiais elétricos, hidráulicos, automação,
              ferragens e iluminação em Guarulhos.
            </p>
            <p className="text-accent font-heading font-semibold italic">
              "Hei de vencer"
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Links rápidos</h3>
            <ul className="space-y-3">
              {[
                { href: "#inicio", label: "Início" },
                { href: "#sobre", label: "Sobre nós" },
                { href: "#produtos", label: "Produtos" },
                { href: "#contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  Av. Brigadeiro Faroa Lima, 554
                  <br />
                  Bairro Cocaia, Guarulhos - SP
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:cesarmessias.gcg@gmail.com"
                  className="text-background/70 text-sm hover:text-accent transition-colors"
                >
                  cesarmessias.gcg@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-accent flex-shrink-0" />
                <span className="text-background/70 text-sm">
                  Seg-Sex: 8h às 17h
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-accent flex-shrink-0" />
                <a
                  href="https://instagram.com/eletrica_mania"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 text-sm hover:text-accent transition-colors"
                >
                  @eletrica_mania
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm text-center md:text-left">
            © {currentYear} ELÉTRICA MANIA. Todos os direitos reservados.
            <br />
            CNPJ: 14.682.980/0001-64
          </p>
          <div className="flex items-center gap-2 text-background/50 text-sm">
            <Zap className="w-4 h-4 text-accent" />
            <span>Energia para suas obras</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
