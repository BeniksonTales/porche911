"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import { TOTAL_FRAMES, SEQUENCE_FOLDER, FILENAME_PATTERN, carData } from "@/data/carData";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Use ONE scroll source to prevent desynchronization
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black relative">
      <Navbar />

      {/* Scroll Sequence Section */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Canvas Background */}
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={TOTAL_FRAMES}
            imageFolderPath={SEQUENCE_FOLDER}
            filenamePattern={FILENAME_PATTERN}
          />

          {/* HUD Overlay */}
          <ZondaExperience scrollYProgress={scrollYProgress} />

          {/* Background Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-pagani-black/50 pointer-events-none" />
        </div>
      </section>

      {/* Additional UI Content */}
      <div className="relative z-20 bg-pagani-black px-6 md:px-12 py-24 border-t border-pagani-gold/20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {carData.engine.specs.map((spec) => (
            <div key={spec.label} className="flex flex-col gap-2 border-l border-pagani-gold/50 pl-6 py-4">
              <span className="text-[10px] text-pagani-gold font-orbitron tracking-[0.3em]">{spec.label}</span>
              <span className="text-3xl font-orbitron font-bold">{spec.value}</span>
            </div>
          ))}
        </div>

        <div className="mt-32 max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-8">ENGINEERING <span className="text-pagani-gold">PRECISION</span></h2>
          <p className="text-white/60 font-rajdhani text-lg leading-relaxed mb-12">
            Every detail of the 911 GT3 RS is a testament to Porsche's commitment to track performance.
            From the central radiator concept to the adjustable rear wing with DRS,
            this is more than a car—it's a masterpiece of aerodynamics.
          </p>
          <button className="px-12 py-4 border border-pagani-gold text-pagani-gold font-orbitron text-sm tracking-widest hover:bg-pagani-gold hover:text-black transition-all">
            BOOK TEST DRIVE
          </button>
        </div>
      </div>

      <Footer />
    </main>
  );
}

function Footer() {
  return (
    <footer className="bg-pagani-black py-12 px-6 md:px-12 border-t border-carbon-gray">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col">
          <span className="font-orbitron font-bold text-lg">PORSCHE</span>
          <span className="text-[10px] text-white/30 font-rajdhani uppercase tracking-widest">© 2024 Porsche Motors / Showcase by Antigravity</span>
        </div>
        <div className="flex gap-8 text-[10px] font-orbitron text-white/50 tracking-widest">
          <a href="#" className="hover:text-pagani-gold">PRIVACY POLICY</a>
          <a href="#" className="hover:text-pagani-gold">TERMS OF SERVICE</a>
          <a href="#" className="hover:text-pagani-gold">CONTACT</a>
        </div>
      </div>
    </footer>
  );
}
