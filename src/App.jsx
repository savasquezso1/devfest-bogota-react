import { useEffect } from "react";
import { ScrollTrigger } from "./gsap";
import useFontsReady from "./hooks/useFontsReady";
import useLenis from "./hooks/useLenis";
import Nav from "./components/Nav";
import Cursor from "./components/Cursor";
import Hero from "./components/Hero";
import Ribbons from "./components/Ribbons";
import Manifesto from "./components/Manifesto";
import HorizontalScroll from "./components/HorizontalScroll";
import Logos from "./components/Logos";
import GoogleSection from "./components/GoogleSection";
import Dive from "./components/Dive";
import Work from "./components/Work";
import Toolkit from "./components/Toolkit";
import Services from "./components/Services";
import Process from "./components/Process";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const ready = useFontsReady();
  useLenis(ready);

  // Child effects run first (in DOM order, so pins are created top to bottom); then measure once.
  useEffect(() => {
    if (ready) ScrollTrigger.refresh();
  }, [ready]);

  return (
    <>
      <Cursor />
      <Nav />
      <Hero ready={ready} />
      <Ribbons ready={ready} />
      <Manifesto ready={ready} />
      <HorizontalScroll ready={ready} />
      <Logos />
      <GoogleSection ready={ready} />
      <Dive ready={ready} />
      <Work ready={ready} />
      <Services ready={ready} />
      <Toolkit ready={ready} />
      <Process ready={ready} />
      <Faq ready={ready} />
      <Contact ready={ready} />
      <Footer ready={ready} />
    </>
  );
}
