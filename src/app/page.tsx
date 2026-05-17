import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import HeroVideo from "@/app/components/sections/HeroVideo";
import NewsSection from "@/app/components/sections/NewSection";
import CalendarSection from "@/app/components/sections/CalendarSection";
import PilarsSection from "@/app/components/sections/PilarsSection";
import CommunitySection from "@/app/components/sections/CommunitySection";
import ContactCTA from "@/app/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Header />
      <HeroVideo />
      <NewsSection />
      <CalendarSection />
      <PilarsSection />
      <CommunitySection />
      <ContactCTA />
      <Footer />
    </main>
  );
}
