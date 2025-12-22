import { useEffect } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      <Header />
      
      {/* Espaçador para o header - responsivo */}
      {/* Mobile: ~56px, Tablet: ~88px, Desktop: ~120px */}
      <div className="flex-shrink-0 h-[56px] sm:h-[72px] md:h-[88px] lg:h-[120px]" />
      
      {/* Conteúdo da página */}
      <div className="flex-1 w-full">
        {/* Área de conteúdo vazia */}
      </div>
    </div>
  );
};

export default Vitrine;
