import Hero from "@/components/hero/Hero";
import MenuShowcase from "@/components/menu/MenuShowcase";
import AboutSection from "@/components/about/AboutSection";
import SignatureCarousel from "@/components/home/SignatureCarousel";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import OrderReservationSection from "@/components/reservations/OrderReservationSection";
import DishOfTheDay from "@/components/marketing/DishOfTheDay";

export default function Home() {
  return (
    <main className="min-h-screen bg-forest-green">
      <Hero />
      <AboutSection />
      <DishOfTheDay />
      <SignatureCarousel />
      <MenuShowcase />
      <OrderReservationSection />
      <TestimonialsSection />
    </main>
  );
}
