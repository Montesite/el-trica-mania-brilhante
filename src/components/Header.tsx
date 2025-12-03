import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ShoppingBag } from "lucide-react";
import logo from "@/assets/logo-eletrica-mania.jpg";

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
      {/* Top bar */}
      <div className="bg-primary text-primary-foreground py-2 hidden md:block">
        <div className="container-custom flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a
              href="mailto:cesarmessias.gcg@gmail.com"
              className="flex items-center gap-2 hover:text-accent transition-colors"
            >
              <Mail className="w-4 h-4" />
              cesarmessias.gcg@gmail.com
            </a>
          </div>
          <p className="font-medium">Segunda a Sexta: 8h às 17h</p>
        </div>
      </div>

      {/* Main header */}
      <div className="container-custom py-4">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logo}
              alt="ELÉTRICA MANIA - Logo"
              className="h-12 md:h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>{renderNavLink(link)}</li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/vitrine"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-heading font-semibold hover:bg-primary-dark transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Vitrine
            </Link>
            <a
              href="https://wa.me/5511999999999"
              className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-lg font-heading font-semibold hover:bg-accent-dark transition-colors shadow-custom-sm hover:shadow-custom-md"
            >
              <Phone className="w-4 h-4" />
              Orçamento
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </nav>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4 animate-fade-in">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>{renderMobileNavLink(link)}</li>
              ))}
              <li>
                <Link
                  to="/vitrine"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading font-semibold hover:bg-primary-dark transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Acessar vitrine
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/5511999999999"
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
