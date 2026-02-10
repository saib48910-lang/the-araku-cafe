"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Search, Utensils, Calendar, Users, Phone, Mail, ChevronRight, CheckCircle } from "lucide-react";

export default function OrderReservationSection() {
    return (
        <section id="reservations" className="relative min-h-screen flex flex-col lg:flex-row bg-forest-green text-cream">
            {/* LEFT: ONLINE ORDERING */}
            <div id="order" className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-center relative overflow-hidden group">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:20px_20px]" />

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative z-10"
                >
                    <h3 className="font-display text-gold uppercase tracking-widest text-sm mb-4">Craving Araku Flavors?</h3>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-white">Order Online</h2>

                    <div className="bg-black/20 p-8 rounded-2xl border border-white/5 backdrop-blur-sm mb-8">
                        {/* Toggle */}
                        <div className="flex bg-black/40 rounded-full p-1 mb-8 w-fit">
                            <button className="px-6 py-2 rounded-full bg-gold text-forest-green font-bold text-sm shadow-lg">Delivery</button>
                            <button className="px-6 py-2 rounded-full text-gray-400 hover:text-white font-medium text-sm transition-colors">Pickup</button>
                        </div>

                        {/* Location Input */}
                        <div className="mb-6 relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" size={20} />
                            <input
                                type="text"
                                placeholder="Enter delivery location..."
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-gold/50 transition-colors"
                            />
                        </div>

                        {/* Integration Badges */}
                        <div className="flex gap-4 mb-8">
                            <div className="flex-1 bg-white/5 rounded-lg p-3 flex items-center justify-center border border-white/10 grayscale hover:grayscale-0 transition-all cursor-pointer hover:bg-white/10">
                                <span className="font-bold">Zomato</span>
                            </div>
                            <div className="flex-1 bg-white/5 rounded-lg p-3 flex items-center justify-center border border-white/10 grayscale hover:grayscale-0 transition-all cursor-pointer hover:bg-white/10">
                                <span className="font-bold text-orange-500">Swiggy</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-gray-400 mb-8">
                            <Clock size={14} className="text-gold" />
                            <span>Est. Delivery: 30-45 mins</span>
                            <span className="w-1 h-1 rounded-full bg-gray-600" />
                            <span>Min Order: ₹200</span>
                        </div>

                        <button className="w-full py-4 bg-gold text-forest-green font-display font-bold text-lg tracking-widest rounded-xl hover:bg-white transition-all flex items-center justify-center gap-2">
                            BROWSE MENU <ChevronRight size={20} />
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* RIGHT: TABLE RESERVATION */}
            <div className="w-full lg:w-1/2 p-8 md:p-16 lg:p-24 bg-black/20 flex flex-col justify-center relative">
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="max-w-md mx-auto w-full"
                >
                    <h3 className="font-display text-gold uppercase tracking-widest text-sm mb-4">Dine With Us</h3>
                    <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-white">Reserve a Table</h2>

                    <form className="space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gold uppercase tracking-wider">Date</label>
                                <div className="relative">
                                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input type="date" className="w-full bg-forest-green/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold transition-colors appearance-none" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-gold uppercase tracking-wider">Time</label>
                                <div className="relative">
                                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input type="time" className="w-full bg-forest-green/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold transition-colors appearance-none" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gold uppercase tracking-wider">Guests</label>
                            <div className="relative">
                                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <select className="w-full bg-forest-green/50 border border-white/10 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-gold transition-colors appearance-none">
                                    <option>2 Guests</option>
                                    <option>3 Guests</option>
                                    <option>4 Guests</option>
                                    <option>5+ Guests</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gold uppercase tracking-wider">Contact Details</label>
                            <input type="text" placeholder="Full Name" className="w-full bg-forest-green/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors mb-3" />
                            <input type="tel" placeholder="Phone Number" className="w-full bg-forest-green/50 border border-white/10 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-gold transition-colors" />
                        </div>

                        <div className="pt-4">
                            <button type="button" className="w-full py-4 bg-transparent border border-gold text-gold font-display font-bold text-lg tracking-widest rounded-xl hover:bg-gold hover:text-forest-green transition-all flex items-center justify-center gap-2">
                                BOOK TABLE
                            </button>
                        </div>
                    </form>

                    <p className="mt-6 text-center text-xs text-gray-500">
                        Or call us directly at <a href="#" className="text-gold hover:underline">+91 98765 43210</a>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
