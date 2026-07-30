import { MapPin, Mail, Clock, Instagram, Facebook, Zap } from "lucide-react";
import logo from "@/assets/logo-eletrica-mania.webp";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background">
      <div className="container-custom py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Logo & About */}
          <div className="sm:col-span-2">
            <img
              src={logo}
              alt="ELÉTRICA MANIA"
              className="h-12 sm:h-14 md:h-16 w-auto mb-4 sm:mb-6 bg-background p-2 rounded-lg"
            />
            <p className="text-background/70 leading-relaxed mb-4 sm:mb-6 max-w-md text-sm sm:text-base">
              Há mais de 10 anos no mercado, a ELÉTRICA MANIA é sua revenda
              especializada em materiais elétricos, hidráulicos, automação,
              ferragens e iluminação em Guarulhos.
            </p>
            <p className="text-accent font-heading font-semibold italic text-sm sm:text-base">
              "Hei de vencer"
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg mb-4 sm:mb-6">Links rápidos</h3>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { href: "#inicio", label: "Início" },
                { href: "#sobre", label: "Sobre nós" },
                { href: "#produtos", label: "Produtos" },
                { href: "#contato", label: "Contato" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-accent transition-colors text-sm sm:text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-base sm:text-lg mb-4 sm:mb-6">Contato</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-xs sm:text-sm">
                  Av. Brigadeiro Faroa Lima, 554
                  <br />
                  Bairro Cocaia, Guarulhos - SP
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <a
                  href="mailto:cesarmessias.gcg@gmail.com"
                  className="text-background/70 text-xs sm:text-sm hover:text-accent transition-colors break-all"
                >
                  cesarmessias.gcg@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <span className="text-background/70 text-xs sm:text-sm">
                  Seg-Sex: 8h às 17h
                </span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <a
                  href="https://www.facebook.com/people/Eletrica-Mania/100064391670611/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 text-xs sm:text-sm hover:text-accent transition-colors"
                >
                  Elétrica Mania
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-accent flex-shrink-0" />
                <a
                  href="https://www.instagram.com/eletrica_mania/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-background/70 text-xs sm:text-sm hover:text-accent transition-colors"
                >
                  @eletrica_mania
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t border-background/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-xs sm:text-sm text-center sm:text-left">
            © {currentYear} ELÉTRICA MANIA. Todos os direitos reservados.
            <br className="sm:hidden" />
            <span className="hidden sm:inline"> | </span>
            CNPJ: 14.682.980/0001-64
          </p>
          <div className="flex items-center gap-2 text-background/50 text-xs sm:text-sm">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent" />
            <span>Energia para suas obras</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
