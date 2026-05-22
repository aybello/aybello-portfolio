/* ============================================================
   PAGE: Home
   Design: Quiet Authority — single-page portfolio assembling
   all sections in order: Hero, About, Experience, Ventures,
   Wellness, Credentials, Partnerships, Contact.
   ============================================================ */
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import VenturesSection from "@/components/VenturesSection";
import CredentialsSection from "@/components/CredentialsSection";
import PartnershipsSection from "@/components/PartnershipsSection";
import WellnessSection from "@/components/WellnessSection";
import WorkSection from "@/components/WorkSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <VenturesSection />
      <WorkSection />
      <WellnessSection />
      <CredentialsSection />
      <PartnershipsSection />
      <ContactSection />
    </div>
  );
}
