import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Press from "@/components/Press";
import Services from "@/components/Services";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Press />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
