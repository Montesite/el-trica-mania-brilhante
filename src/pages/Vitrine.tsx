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
      
      {/* Espaçador fixo para o header - 120px desktop, 88px mobile */}
      <div className="flex-shrink-0 h-[88px] md:h-[120px]" />
      
      {/* Iframe ocupa todo o espaço restante menos o badge */}
      <div className="flex-1 w-full" style={{ marginBottom: "63px" }}>
        <iframe
          src="https://eletmania.egestor.com.br/vitrine/"
          title="Demonstração de Vitrine"
          className="w-full h-full border-none"
        />
      </div>
    </div>
  );
};

export default Vitrine;
