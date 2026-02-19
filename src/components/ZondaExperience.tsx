"use client";

import { motion, useTransform, MotionValue, AnimatePresence } from "framer-motion";
import { carData } from "@/data/carData";

interface Props {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: Props) {
    // Phases: 0-33 (Hero), 33-66 (Design), 66-100 (Engine)
    const phase = useTransform(scrollYProgress, [0, 0.33, 0.66, 1], [0, 1, 2, 3]);

    return (
        <div className="relative z-10 w-full h-full pointer-events-none">
            {/* HUD Elements */}
            <div className="absolute inset-x-12 inset-y-24 flex flex-col justify-between">
                {/* Top HUD Line */}
                <div className="flex justify-between items-start border-t border-pagani-gold/30 pt-4">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] text-pagani-gold font-orbitron">SYSTEM STATUS</span>
                        <span className="text-[10px] text-white/50 font-rajdhani">NOMINAL // GT3 RS ACTIVE</span>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] text-pagani-gold font-orbitron">LATITUDE</span>
                        <span className="text-[10px] text-white/50 font-rajdhani">48.7758° N, 9.1829° E</span>
                    </div>
                </div>

                {/* Center Content based on Phases */}
                <div className="flex-1 flex flex-col justify-center relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={Math.floor(scrollYProgress.get() * 3)} // Simplified phase trigger for demo
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-xl"
                        >
                            {/* This is dynamic logic mapped to scroll in the Orchestrator or here */}
                            <ScrollContent scrollYProgress={scrollYProgress} />
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Bottom HUD Line */}
                <div className="flex justify-between items-end border-b border-pagani-gold/30 pb-4">
                    <div className="flex flex-col gap-1">
                        <span className="text-[10px] text-pagani-gold font-orbitron">SCROLL PHASE</span>
                        <div className="flex gap-1 h-1 w-32 bg-white/10 overflow-hidden">
                            <motion.div
                                style={{ scaleX: scrollYProgress }}
                                className="h-full bg-pagani-gold origin-left w-full"
                            />
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] text-pagani-gold font-orbitron">TRACTION</span>
                            <span className="text-[10px] text-white">98% COMPLETED</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[10px] text-pagani-gold font-orbitron">DOWNFORCE</span>
                            <span className="text-[10px] text-white">860 KG @ 177 MPH</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ScrollContent({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    // We'll use opacity transforms to show hide sections
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.33], [1, 1, 0]);
    const designOpacity = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [0, 1, 1, 0]);
    const engineOpacity = useTransform(scrollYProgress, [0.66, 0.75, 1], [0, 1, 1]);

    const engineX = useTransform(scrollYProgress, [0.66, 0.75], [50, 0]);

    return (
        <div className="relative h-96 w-full text-white pointer-events-auto">
            {/* HERO SECTION */}
            <motion.div style={{ opacity: heroOpacity }} className="absolute inset-0 flex flex-col justify-center">
                <h2 className="text-pagani-gold text-lg mb-2">{carData.hero.subtitle}</h2>
                <h1 className="text-7xl md:text-9xl font-black mb-6 leading-none">{carData.hero.title}</h1>
                <p className="text-xl font-rajdhani max-w-md text-white/70 mb-8">{carData.hero.description}</p>
                <div className="flex gap-4">
                    <button className="bg-pagani-gold text-black px-8 py-3 font-orbitron font-bold text-sm tracking-widest uppercase">
                        Explore Story
                    </button>
                    <div className="h-12 w-[1px] bg-pagani-gold/50 rotate-12" />
                </div>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div style={{ opacity: designOpacity }} className="absolute inset-0 flex flex-col justify-center">
                <h2 className="text-pagani-gold text-lg mb-2">DESIGN</h2>
                <h1 className="text-6xl md:text-8xl font-black mb-6 leading-none">{carData.design.title}</h1>
                <p className="text-xl font-rajdhani max-w-md text-white/70">{carData.design.description}</p>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, x: engineX }}
                className="absolute inset-0 flex flex-col justify-center items-end text-right"
            >
                <h2 className="text-pagani-gold text-lg mb-2">PERFORMANCE</h2>
                <h1 className="text-6xl md:text-8xl font-black mb-8 leading-none">{carData.engine.title}</h1>
                <div className="flex flex-col gap-6">
                    {carData.engine.specs.map((spec) => (
                        <div key={spec.label} className="flex flex-col">
                            <span className="text-xs text-pagani-gold font-orbitron">{spec.label}</span>
                            <span className="text-4xl font-bold font-orbitron italic">{spec.value}</span>
                            <div className="h-[1px] w-32 bg-pagani-gold/30 mt-1 self-end" />
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
