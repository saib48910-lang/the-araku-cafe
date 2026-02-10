"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MenuItem } from "@/data/menuItems";
import { X, Star, Flame } from "lucide-react";

interface MenuItemModalProps {
    item: MenuItem | null;
    onClose: () => void;
}

export default function MenuItemModal({ item, onClose }: MenuItemModalProps) {
    if (!item) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-2xl w-full bg-forest-green border border-gold/20 rounded-xl overflow-hidden shadow-2xl"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-10 p-2 bg-black/40 rounded-full text-cream hover:bg-black/60 transition-colors"
                    >
                        <X size={20} />
                    </button>

                    <div className="flex flex-col md:flex-row">
                        {/* Image Section */}
                        <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-gray-900">
                            {/* Simplified Placeholder - replace with Image component in real scenario */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black" />
                            {item.isArakuSpecial && (
                                <div className="absolute top-4 left-4 flex items-center gap-1 bg-gold text-forest-green text-xs font-bold px-3 py-1 rounded-sm shadow-lg">
                                    <span>👑</span> ARAKU SPECIAL
                                </div>
                            )}
                        </div>

                        {/* Content Section */}
                        <div className="w-full md:w-1/2 p-8">
                            <div className="flex items-start justify-between mb-2">
                                <h2 className="font-serif text-2xl font-bold text-cream">
                                    {item.name}
                                </h2>
                                <div className={`p-1 border ${item.isVeg ? "border-green-500" : "border-red-500"} rounded-sm flex items-center justify-center w-5 h-5`}>
                                    <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                                </div>
                            </div>

                            {item.rating && (
                                <div className="flex items-center gap-1 text-gold text-sm mb-4">
                                    <Star size={14} fill="currentColor" />
                                    <span>{item.rating}</span>
                                    <span className="text-gray-400 font-light ml-1">(120+ reviews)</span>
                                </div>
                            )}

                            <p className="font-display text-2xl text-gold font-bold mb-6">
                                ₹{item.price.toFixed(2)}
                            </p>

                            <p className="text-gray-300 font-light leading-relaxed mb-6">
                                {item.description}
                            </p>

                            {item.ingredients && (
                                <div className="mb-8">
                                    <h4 className="text-xs font-bold text-gold uppercase tracking-widest mb-2">Key Ingredients</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {item.ingredients.map((ing, i) => (
                                            <span key={i} className="text-xs px-2 py-1 bg-white/5 rounded text-gray-400">{ing}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <button className="w-full py-3 bg-gold text-forest-green font-display font-bold tracking-widest hover:bg-yellow-500 transition-colors">
                                ADD TO ORDER
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
