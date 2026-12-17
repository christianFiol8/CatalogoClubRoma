import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Catalog from "@/components/Catalog";
import HowToBuy from "@/components/HowToBuy";
import SizeGuide from "@/components/SizeGuide";
import Manifesto from "@/components/Manifesto";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <HowToBuy />
        <SizeGuide />
        <Manifesto />
        <Contact />
      </main>
      <Footer />
    </>
  );
}