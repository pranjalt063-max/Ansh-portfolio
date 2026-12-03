import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Services from "./components/Services";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import VideoModal from "./components/VideoModal";

export default function App() {
  const [video, setVideo] = useState(null);
  return (
    <>
      <Navbar />
      <main>
        <Hero onPlay={setVideo} />
        <Work onPlay={setVideo} />
        <Services />
        <Process />
        <Testimonials />
        <About />
        <Contact />
      </main>
      <Footer />
      {video && <VideoModal video={video} onClose={() => setVideo(null)} />}
    </>
  );
}
