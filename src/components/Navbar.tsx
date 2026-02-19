"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export default function Navbar() {
    const { scrollY } = useScroll();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        return scrollY.onChange((latest) => {
            setIsScrolled(latest > 50);
        });
    }, [scrollY]);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className={cn(
                "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 md:px-12",
                isScrolled ? "glass h-16" : "bg-transparent h-24"
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center h-full">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-pagani-gold rounded-sm flex items-center justify-center font-orbitron font-bold text-black text-xs">
                        P
                    </div>
                    <span className="font-orbitron font-bold text-xl tracking-tighter">
                        PORSCHE
                    </span>
                </div>

                <div className="hidden md:flex gap-8 font-rajdhani text-sm font-medium tracking-widest">
                    {["HERO", "DESIGN", "ENGINE", "SPECS"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="hover:text-pagani-gold transition-colors"
                        >
                            {item}
                        </a>
                    ))}
                </div>

                <button className="px-6 py-2 border border-pagani-gold text-pagani-gold font-orbitron text-xs tracking-widest hover:bg-pagani-gold hover:text-black transition-all duration-300">
                    INQUIRE NOW
                </button>
            </div>
        </motion.nav>
    );
}
