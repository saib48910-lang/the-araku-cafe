"use client";

import { motion } from "framer-motion";

export default function OffersTicker() {
    return (
        <div className="bg-gold text-[#0f2818] py-2 overflow-hidden relative z-40 border-b border-[#0f2818]/10">
            <motion.div
                animate={{ x: [0, -1000] }}
                transition={{
                    repeat: Infinity,
                    duration: 20,
                    ease: "linear",
                }}
                className="whitespace-nowrap flex gap-16 font-display font-bold text-xs uppercase tracking-widest items-center"
            >
                <span>🌟 Grand Opening Offer: Flat 20% OFF on all Signature Biryanis!</span>
                <span>☕ Try our Award-Winning Araku Valley Coffee</span>
                <span>🍃 100% Organic Ingredients used in all preparations</span>
                <span>🥘 Chef's Special: Bamboo Chicken Available Today!</span>
                <span>🌟 Grand Opening Offer: Flat 20% OFF on all Signature Biryanis!</span>
                <span>☕ Try our Award-Winning Araku Valley Coffee</span>
                <span>🍃 100% Organic Ingredients used in all preparations</span>
                <span>🥘 Chef's Special: Bamboo Chicken Available Today!</span>
            </motion.div>
        </div>
    );
}
