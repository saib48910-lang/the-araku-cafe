"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PartyPopper } from "lucide-react";
import EventInquiryModal from "@/components/forms/EventInquiryModal";

export default function FloatingEvents() {
    const [isOpen, setIsOpen] = useState(false);
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 800) {
                setShowButton(true);
            } else {
                setShowButton(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <AnimatePresence>
                {showButton && !isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-24 left-4 z-40 bg-gold text-[#0f2818] p-3 rounded-full shadow-lg border-2 border-[#0f2818] md:bottom-8 md:left-8 hidden md:flex items-center justify-center group"
                        aria-label="Book Event"
                    >
                        <PartyPopper size={24} />
                        <span className="absolute left-full ml-3 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            Plan an Event
                        </span>
                    </motion.button>
                )}
            </AnimatePresence>

            <EventInquiryModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}
