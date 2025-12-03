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

  // Header tem ~112px no desktop (32px top bar + 80px main) e ~80px no mobile
  const headerHeight = "112px";
  const badgeHeight = "63px";

  return (
    <div className="h-screen w-full overflow-hidden">
      <Header />
      
      {/* Container do iframe - começa após o header */}
      <div 
        className="w-full"
        style={{ 
          paddingTop: headerHeight,
          height: `calc(100vh - ${badgeHeight})`,
        }}
      >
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
