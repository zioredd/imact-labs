import HeroSection from "./components/HeroSection";
import ClientsSection from "./components/ClientsSection";
import StatsSection from "./components/StatsSection";
import OurServicesSection from "./components/OurServicesSection";
import RevenuePowerhouseSection from "./components/RevenueSection";

export default function RootPage() {
  return (
    <>
      <HeroSection />
      <ClientsSection />
      <StatsSection />
      <OurServicesSection />
      <RevenuePowerhouseSection />
    </>
  );
}
