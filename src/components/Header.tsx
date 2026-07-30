import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ShoppingBag, Instagram, Facebook } from "lucide-react";
import logo from "@/assets/logo-eletrica-mania.webp";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: isHomePage ? "#inicio" : "/#inicio", label: "Início" },
    { href: isHomePage ? "#sobre" : "/#sobre", label: "Sobre" },
    { href: isHomePage ? "#produtos" : "/#produtos", label: "Produtos" },
    { href: isHomePage ? "#contato" : "/#contato", label: "Contato" },
  ];

  const renderNavLink = (link: { href: string; label: string }) => {
    if (!isHomePage && link.href.startsWith("/#")) {
      return (
        <Link
          to={link.href}
          className="font-heading font-medium text-foreground hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
        >
          {link.label}
        </Link>
      );
    }

    return (
      <a
        href={link.href}
        className="font-heading font-medium text-foreground hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
      >
        {link.label}
      </a>
    );
  };

  const renderMobileNavLink = (link: { href: string; label: string }) => {
    if (!isHomePage && link.href.startsWith("/#")) {
      return (
        <Link
          to={link.href}
          onClick={() => setIsMobileMenuOpen(false)}
          className="block font-heading font-medium text-foreground hover:text-primary transition-colors py-2"
        >
          {link.label}
        </Link>
      );
    }

    return (
      <a
        href={link.href}
        onClick={() => setIsMobileMenuOpen(false)}
        className="block font-heading font-medium text-foreground hover:text-primary transition-colors py-2"
      >
        {link.label}
      </a>
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-background ${
        isScrolled ? "shadow-custom-md" : ""
      }`}
    >
      {/* Top bar - hidden on mobile */}
      <div className="bg-primary text-primary-foreground py-1.5 sm:py-2 hidden md:block">
        <div className="container-custom flex justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center gap-4 lg:gap-6">
            <a
              href="mailto:cesarmessias.gcg@gmail.com"
              className="flex items-center gap-1.5 sm:gap-2 hover:text-accent transition-colors"
            >
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">cesarmessias.gcg@gmail.com</span>
              <span className="sm:hidden">Email</span>
            </a>
          </div>
          <p className="font-medium text-xs sm:text-sm">Seg-Sex: 8h às 17h</p>
        </div>
      </div>

      {/* Main header */}
      <div className="container-custom py-2 sm:py-3 lg:py-4">
        <nav className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <img
              src={logo}
              alt="ELÉTRICA MANIA - Logo"
              className="h-10 sm:h-12 lg:h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>{renderNavLink(link)}</li>
            ))}
          </ul>

          {/* CTA Buttons - Desktop & Tablet */}
          <div className="hidden sm:flex items-center gap-2 lg:gap-3">
            <a
              href="https://www.facebook.com/people/Eletrica-Mania/100064391670611/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 lg:gap-2 bg-[#1877F2] text-white px-3 lg:px-5 py-2 lg:py-2.5 rounded-lg font-heading font-semibold text-sm lg:text-base hover:bg-[#166FE5] transition-colors shadow-custom-sm hover:shadow-custom-md"
            >
              <Facebook className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span className="hidden md:inline">Facebook</span>
            </a>
            <a
              href="https://www.instagram.com/eletrica_mania/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 lg:gap-2 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-white px-3 lg:px-5 py-2 lg:py-2.5 rounded-lg font-heading font-semibold text-sm lg:text-base hover:opacity-90 transition-opacity shadow-custom-sm hover:shadow-custom-md"
            >
              <Instagram className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span className="hidden md:inline">Instagram</span>
            </a>
            <Link
              to="/vitrine"
              className="flex items-center gap-1.5 lg:gap-2 bg-primary text-primary-foreground px-3 lg:px-5 py-2 lg:py-2.5 rounded-lg font-heading font-semibold text-sm lg:text-base hover:bg-primary-dark transition-colors"
            >
              <ShoppingBag className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span className="hidden md:inline">Vitrine</span>
            </Link>
            <a
              href="https://wa.me/5511998894090"
              className="flex items-center gap-1.5 lg:gap-2 bg-accent text-accent-foreground px-3 lg:px-5 py-2 lg:py-2.5 rounded-lg font-heading font-semibold text-sm lg:text-base hover:bg-accent-dark transition-colors shadow-custom-sm hover:shadow-custom-md"
            >
              <Phone className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
              <span className="hidden md:inline">Orçamento</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="sm:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          {/* Tablet Menu Button (shows nav items in dropdown) */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="hidden sm:block lg:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile/Tablet Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-3 sm:mt-4 pb-4 border-t border-border pt-4 animate-fade-in">
            <ul className="flex flex-col gap-3 sm:gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>{renderMobileNavLink(link)}</li>
              ))}
              <li className="sm:hidden">
                <a
                  href="https://www.facebook.com/people/Eletrica-Mania/100064391670611/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#1877F2] text-white px-6 py-3 rounded-lg font-heading font-semibold hover:bg-[#166FE5] transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  Curta no Facebook
                </a>
              </li>
              <li className="sm:hidden">
                <a
                  href="https://www.instagram.com/eletrica_mania/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 text-white px-6 py-3 rounded-lg font-heading font-semibold hover:opacity-90 transition-opacity"
                >
                  <Instagram className="w-4 h-4" />
                  Siga no Instagram
                </a>
              </li>
              <li className="sm:hidden">
                <Link
                  to="/vitrine"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading font-semibold hover:bg-primary-dark transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Acessar vitrine
                </Link>
              </li>
              <li className="sm:hidden">
                <a
                  href="https://wa.me/5511998894090"
                  className="flex items-center justify-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-heading font-semibold hover:bg-accent-dark transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Solicitar orçamento
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
