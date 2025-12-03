import { useEffect } from "react";
import Header from "@/components/Header";

const Vitrine = () => {
  useEffect(() => {
    // Trava o scroll da página principal
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    
    return () => {
      // Restaura o scroll ao sair da página
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden flex flex-col">
      {/* Header fixo - 80px */}
      <div className="h-20 flex-shrink-0">
        <Header />
      </div>
      
      {/* Iframe - ocupa espaço restante (100vh - 80px header - 63px badge) */}
      <div 
        className="w-full flex-1"
        style={{ height: "calc(100vh - 80px - 63px)" }}
      >
        <iframe
          src="https://eletmania.egestor.com.br/vitrine/"
          title="Demonstração de Vitrine"
          className="w-full h-full border-none"
          style={{ border: "none" }}
        />
      </div>
      
      {/* Espaço reservado para o badge MonteSite - 63px */}
      <div className="h-[63px] flex-shrink-0 w-full" />
    </div>
  );
};

export default Vitrine;
