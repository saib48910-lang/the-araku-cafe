"use client";

import { motion } from "framer-motion";
import { Star, Flame, Utensils } from "lucide-react";
import Image from "next/image";

export default function DishOfTheDay() {
    return (
        <section className="py-20 bg-forest-green relative overflow-hidden">
            {/* Background Decorative Bloom */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row items-center gap-12">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 space-y-6"
                    >
                        <div className="flex items-center gap-2 text-gold font-display font-bold tracking-widest uppercase text-sm">
                            <Flame size={18} className="animate-pulse" />
                            <span>Chef's Special Selection</span>
                        </div>

                        <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight">
                            Bamboo Chicken <br />
                            <span className="text-gold italic">Biryani</span>
                        </h2>

                        <p className="text-gray-300 leading-relaxed text-lg">
                            Our signature dish cooked inside organic bamboo shoots, infused with aromatic Araku spices and slow-cooked over wood fire. A distinct smoky flavor that melts in your mouth.
                        </p>

                        <div className="flex gap-6 py-4">
                            <div className="flex flex-col">
                                <span className="text-gold font-bold text-2xl">4.9</span>
                                <div className="flex text-gold text-xs">
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                    <Star size={12} fill="currentColor" />
                                </div>
                                <span className="text-gray-500 text-xs mt-1">Rating</span>
                            </div>
                            <div className="w-px bg-white/10" />
                            <div className="flex flex-col">
                                <span className="text-gold font-bold text-2xl">45m</span>
                                <span className="text-gray-500 text-xs mt-1">Prep Time</span>
                            </div>
                            <div className="w-px bg-white/10" />
                            <div className="flex flex-col">
                                <span className="text-gold font-bold text-2xl">450cal</span>
                                <span className="text-gray-500 text-xs mt-1">Calories</span>
                            </div>
                        </div>

                        <button className="bg-gold text-[#0f2818] px-8 py-4 rounded-full font-bold tracking-wider hover:bg-white transition-all flex items-center gap-3">
                            <Utensils size={18} />
                            ORDER NOW - ₹399
                        </button>
                    </motion.div>

                    {/* Image Showcase */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full md:w-1/2 relative"
                    >
                        <div className="relative aspect-square w-full max-w-md mx-auto">
                            <div className="absolute inset-0 bg-gold/10 rounded-full blur-2xl animate-pulse" />
                            <div className="relative w-full h-full rounded-full border-2 border-gold/30 p-4 border-dashed animate-[spin_20s_linear_infinite]">
                                <div className="w-full h-full rounded-full border border-gold/10" />
                            </div>
                            {/* Placeholder for actual dish image - using a gradient div for now if no image */}
                            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-orange-900 to-[#0f2818] flex items-center justify-center overflow-hidden shadow-2xl shadow-black/50">
                                <Image src="/images/bamboo-chicken-biryani.jpg" alt="Bamboo Chicken Biryani" fill className="object-cover" />
                            </div>

                            {/* Floating Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                className="absolute top-0 right-0 bg-cream text-[#0f2818] w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold shadow-lg border-4 border-[#0f2818]"
                            >
                                <span className="text-xs uppercase tracking-wide">Only</span>
                                <span className="text-2xl font-serif">₹399</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
