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
    <div className="h-screen w-full overflow-hidden">
      <iframe
        src="https://eletmania.egestor.com.br/vitrine/"
        title="Vitrine Elétrica Mania"
        className="w-full h-full border-none"
      />
    </div>
  );
};

export default Vitrine;
