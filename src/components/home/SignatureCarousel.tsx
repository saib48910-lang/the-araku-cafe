"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems, MenuItem } from "@/data/menuItems";
import { ChevronLeft, ChevronRight, ShoppingBag } from "lucide-react";
import MenuItemModal from "../menu/MenuItemModal";
import Image from "next/image";

// Filter only the requested signature dishes
const signatureDishIds = [101, 1201, 1202, 1203, 1204, 1205];
const signatureItems = menuItems.filter((item) => signatureDishIds.includes(item.id));

export default function SignatureCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

    // Auto-rotation logic
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % signatureItems.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isPaused]);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % signatureItems.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + signatureItems.length) % signatureItems.length);
    };

    return (
        <section className="py-20 bg-black text-cream relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-forest-green/20 to-black z-0" />

            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                <div className="text-center mb-12">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-display uppercase tracking-widest text-sm mb-4"
                    >
                        Chef's Specials
                    </motion.h3>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-5xl font-bold mb-6 text-gold drop-shadow-lg"
                    >
                        Signature Creations
                    </motion.h2>
                </div>

                {/* Carousel Container */}
                <div
                    className="relative h-[500px] w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-white/10 group"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8 }}
                            className="absolute inset-0"
                        >
                            {/* Image & Overlay */}
                            <div className="absolute inset-0 bg-gray-900">
                                <motion.div
                                    animate={{ scale: [1, 1.1] }}
                                    transition={{ duration: 10, ease: "linear" }}
                                    className="w-full h-full relative"
                                >
                                    <Image
                                        src={signatureItems[currentIndex].image}
                                        alt={signatureItems[currentIndex].name}
                                        fill
                                        className="object-cover opacity-80"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 to-black/80 mix-blend-multiply" />
                                </motion.div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
                                <motion.div
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                    className="max-w-2xl"
                                >
                                    {/* Badges */}
                                    <div className="flex gap-3 mb-4">
                                        {signatureItems[currentIndex].isArakuSpecial && (
                                            <span className="bg-gold text-forest-green text-xs font-bold px-3 py-1 rounded-sm shadow-lg flex items-center gap-1 animate-pulse">
                                                <span>👑</span> ARAKU SPECIAL
                                            </span>
                                        )}
                                        {signatureItems[currentIndex].isBestseller && (
                                            <span className="bg-orange-600/90 text-white text-xs font-bold px-3 py-1 rounded-sm backdrop-blur-sm">
                                                ★ BESTSELLER
                                            </span>
                                        )}
                                    </div>

                                    <h3 className="font-serif text-3xl md:text-5xl font-bold text-white mb-2 drop-shadow-md">
                                        {signatureItems[currentIndex].name}
                                    </h3>
                                    <p className="text-gray-300 text-lg font-light mb-6 line-clamp-2 md:line-clamp-none">
                                        {signatureItems[currentIndex].description}
                                    </p>

                                    <div className="flex items-center gap-6">
                                        <span className="font-display text-gold text-3xl font-bold">
                                            ₹{signatureItems[currentIndex].price.toFixed(2)}
                                        </span>
                                        <button
                                            onClick={() => setSelectedItem(signatureItems[currentIndex])}
                                            className="bg-gold text-forest-green px-8 py-3 rounded-sm font-display font-bold tracking-widest hover:bg-white transition-colors flex items-center gap-2"
                                        >
                                            <ShoppingBag size={18} />
                                            ORDER NOW
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/30 text-white rounded-full backdrop-blur-sm hover:bg-gold hover:text-forest-green transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/30 text-white rounded-full backdrop-blur-sm hover:bg-gold hover:text-forest-green transition-all opacity-0 group-hover:opacity-100"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Indicators */}
                    <div className="absolute bottom-4 right-8 flex gap-2">
                        {signatureItems.map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => setCurrentIndex(idx)}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === currentIndex ? "bg-gold w-6" : "bg-white/30 hover:bg-white"
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick View Modal */}
            <MenuItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        </section>
    );
}
