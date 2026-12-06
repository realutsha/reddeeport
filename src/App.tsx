import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Hobbies } from './components/Hobbies';
import { Interests } from './components/Interests';
import { ArchitectureFuture } from './components/ArchitectureFuture';
import { GamingUniverse } from './components/GamingUniverse';
import { Philosophy } from './components/Philosophy';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F6F3EC] text-[#1C1B19] overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Hobbies />
          <Interests />
          <ArchitectureFuture />
          <GamingUniverse />
          <Philosophy />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
