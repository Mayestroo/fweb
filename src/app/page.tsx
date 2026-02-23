import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import JoinTeam from "@/components/JoinTeam";
import Materials from "@/components/Materials";
import Promotions from "@/components/Promotions";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Teachers from "@/components/Teachers";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Stats />
      <About />
      <Teachers />
      <WhyChooseUs />
      <Promotions />
      <JoinTeam />
      <Services />
      <Testimonials />
      <Materials />
      <FAQ />
      <Footer />
    </main>
  );
}
