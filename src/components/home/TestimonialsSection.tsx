"use client";

import { motion } from "framer-motion";
import { Star, Quote, Instagram, Facebook } from "lucide-react";
import { useEffect, useState, useRef } from "react";

// Mock Data
const testimonials = [
    {
        id: 1,
        name: "Priya Sharma",
        rating: 5,
        text: "The Araku Special Chicken Biryani is hands down the best I've had in Tirupati! The ambiance makes it perfect for family dinners.",
        date: "2 days ago",
        image: "/images/user1.jpg", // Placeholder
    },
    {
        id: 2,
        name: "Rahul Verma",
        rating: 5,
        text: "A hidden gem! The coffee is authentic Araku valley goodness. Loved the peaceful vibe and the friendly staff.",
        date: "1 week ago",
        image: "/images/user2.jpg",
    },
    {
        id: 3,
        name: "Sneha Reddy",
        rating: 5,
        text: "Their Nashville Fried Chicken is spicy, crispy, and absolutely delicious. Definitely coming back for more!",
        date: "3 weeks ago",
        image: "/images/user3.jpg",
    },
];

const stats = [
    { label: "Happy Customers", value: 1000, suffix: "+" },
    { label: "Signature Dishes", value: 50, suffix: "+" },
    { label: "Years of Excellence", value: 5, suffix: "" },
    { label: "Average Rating", value: 4.8, suffix: "★" },
];

export default function TestimonialsSection() {
    return (
        <section className="py-24 bg-forest-green text-cream relative overflow-hidden">
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:20px_20px]" />

            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">

                {/* Header */}
                <div className="text-center mb-16">
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold font-display uppercase tracking-widest text-sm mb-4"
                    >
                        Guest Love
                    </motion.h3>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="font-serif text-4xl md:text-5xl font-bold text-white drop-shadow-md"
                    >
                        What Our Guests Say
                    </motion.h2>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {testimonials.map((review, idx) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.2 }}
                            whileHover={{ y: -10 }}
                            className="bg-black/20 p-8 rounded-2xl border border-white/5 hover:border-gold/30 transition-all shadow-lg backdrop-blur-sm relative group"
                        >
                            <Quote className="absolute top-6 right-6 text-gold/20 group-hover:text-gold/40 transition-colors" size={40} />

                            <div className="flex gap-1 mb-4 text-gold">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-gray-300 font-light leading-relaxed mb-6 italic">
                                "{review.text}"
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-700 overflow-hidden">
                                    {/* Placeholder for User Image */}
                                    <div className="w-full h-full bg-gradient-to-br from-gold/50 to-forest-green" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-cream text-sm">{review.name}</h4>
                                    <span className="text-xs text-gray-500">{review.date}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Statistics Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24 border-y border-white/10 py-12">
                    {stats.map((stat, idx) => (
                        <Counter key={idx} {...stat} />
                    ))}
                </div>

                {/* Social Proof CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h3 className="font-serif text-2xl text-white mb-6">
                        Follow our culinary journey on Instagram
                    </h3>
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold tracking-wide hover:shadow-lg hover:shadow-pink-500/30 transition-all transform hover:scale-105"
                    >
                        <Instagram size={20} />
                        @arakucafe
                    </a>

                    {/* Mock Feed Preview */}
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-2 mt-8 opacity-60 hover:opacity-100 transition-opacity">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="aspect-square bg-gray-800 rounded-md overflow-hidden relative group">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-black hover:scale-110 transition-transform duration-500" />
                                <Instagram className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/50 group-hover:text-white" />
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

function Counter({ label, value, suffix }: { label: string, value: number, suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const inView = useInViewWrapper(ref); // Custom Hook or simplified logic

    useEffect(() => {
        if (inView) {
            let start = 0;
            const end = value;
            const duration = 2000;
            const incrementTime = (duration / end) * 0.5; // Speed multiplier

            const timer = setInterval(() => {
                start += Math.ceil(end / 50);
                if (start >= end) {
                    setCount(end);
                    clearInterval(timer);
                } else {
                    setCount(start);
                }
            }, 30); // simplistic animation

            return () => clearInterval(timer);
        }
    }, [inView, value]);

    return (
        <div ref={ref} className="text-center">
            <div className="text-3xl md:text-5xl font-bold text-gold mb-2 font-display">
                {inView ? count : 0}{suffix}
            </div>
            <div className="text-sm text-gray-400 tracking-wider uppercase">{label}</div>
        </div>
    )
}

// Simple Intersection Observer Hook helper
function useInViewWrapper(ref: any) {
    const [isIntersecting, setIntersecting] = useState(false);
    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setIntersecting(entry.isIntersecting));
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref]);
    return isIntersecting;
}
