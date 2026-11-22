import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { SelectedWork } from "./components/SelectedWork";
import { Process } from "./components/Process";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-[#F2F6FA] bg-grid-pattern selection:bg-[#B6FF00] selection:text-[#05070A] relative">
      <Navbar onSelectProjectType={handleSelectService} />
      <main>
        <Hero />
        <Services onSelectService={handleSelectService} />
        <SelectedWork />
        <Process />
        <About />
        <Contact selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
