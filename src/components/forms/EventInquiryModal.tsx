"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Users, Music, Wine, Send } from "lucide-react";
import { useState } from "react";

export default function EventInquiryModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.9, y: 20 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 20 }}
                    className="bg-[#0f2818] w-full max-w-2xl rounded-2xl border border-gold/20 overflow-hidden shadow-2xl relative"
                >
                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>

                    <div className="flex flex-col md:flex-row h-full">
                        {/* Left Panel - Visual */}
                        <div className="w-full md:w-1/3 bg-black/20 p-8 flex flex-col justify-center items-center text-center space-y-6 relative overflow-hidden">
                            <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

                            <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-2">
                                <Wine size={32} />
                            </div>
                            <h3 className="font-serif text-2xl text-gold">Private Events</h3>
                            <p className="text-gray-400 text-sm">Host your weddings, birthdays, and corporate gatherings with Araku elegance.</p>

                            <div className="flex gap-3 text-gold/60">
                                <Music size={20} />
                                <Users size={20} />
                                <Calendar size={20} />
                            </div>
                        </div>

                        {/* Right Panel - Form */}
                        <div className="w-full md:w-2/3 p-8">
                            <h2 className="font-display text-gold font-bold uppercase tracking-widest text-sm mb-6">Send Inquiry</h2>

                            <form className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="Name" className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-gold outline-none" />
                                    <input type="tel" placeholder="Phone" className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-gold outline-none" />
                                </div>
                                <input type="email" placeholder="Email Address" className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-gold outline-none" />

                                <div className="grid grid-cols-2 gap-4">
                                    <select className="bg-white/5 border border-white/10 rounded-lg p-3 text-gray-400 focus:border-gold outline-none">
                                        <option>Event Type</option>
                                        <option>Birthday</option>
                                        <option>Anniversary</option>
                                        <option>Corporate</option>
                                    </select>
                                    <input type="number" placeholder="Guest Count" className="bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-gold outline-none" />
                                </div>

                                <textarea placeholder="Tell us about your event..." rows={3} className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-gold outline-none resize-none"></textarea>

                                <button className="w-full bg-gold text-[#0f2818] font-bold py-3 rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2">
                                    SEND REQUEST <Send size={16} />
                                </button>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
