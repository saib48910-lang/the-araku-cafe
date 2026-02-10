"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <div ref={ref} className="relative h-screen w-full overflow-hidden">
            {/* Background Image with Parallax */}
            <motion.div
                style={{ y: backgroundY }}
                className="absolute inset-0 z-0" // Modified className
            >
                <div className="relative h-full w-full"> {/* New wrapper div */}
                    <Image
                        src="/images/hero-bg.jpg"
                        alt="Araku Cafe Ambiance"
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                    {/* Gradient Overlay - now inside the new wrapper div */}
                    <div className="absolute inset-0 bg-gradient-to-b from-forest-green/90 via-forest-green/70 to-forest-green" />
                </div>
            </motion.div>

            {/* Content */}
            <motion.div
                style={{ y: textY }}
                className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center text-cream"
            >
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="mb-4 font-display text-lg tracking-[0.2em] text-gold uppercase">
                        Welcome to
                    </h2>
                    <h1 className="mb-6 font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white drop-shadow-lg">
                        The Araku Cafe
                    </h1>
                    <p className="mx-auto mb-8 max-w-2xl font-serif text-xl md:text-2xl font-light italic text-gray-200">
                        &ldquo;Where Flavors Meet Elegance&rdquo;
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col gap-4 sm:flex-row"
                >
                    <Link
                        href="#menu"
                        className="group relative overflow-hidden rounded-sm bg-gold px-8 py-3 font-display text-sm font-bold tracking-widest text-forest-green transition-all hover:bg-yellow-600 hover:text-white"
                    >
                        <span className="relative z-10">VIEW MENU</span>
                    </Link>
                    <Link
                        href="#order"
                        className="group relative overflow-hidden rounded-sm border border-cream px-8 py-3 font-display text-sm font-bold tracking-widest text-cream transition-all hover:border-gold hover:text-gold"
                    >
                        <span className="relative z-10">ORDER NOW</span>
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mt-12 flex items-center gap-2 text-sm font-light tracking-wide text-gray-300"
                >
                    <MapPin className="h-4 w-4 text-gold" />
                    <span>Tata Nagar, Tirupati</span>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
            >
                <ArrowDown className="h-8 w-8 text-gold/80" />
            </motion.div>
        </div>
    );
}
