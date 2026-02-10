"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

export default function AboutSection() {
    return (
        <section className="relative py-24 bg-forest-green text-cream overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-start">

                    {/* Left Column: Image Gallery (Masonry Style) */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 grid grid-cols-2 gap-4"
                    >
                        <div className="space-y-4 mt-8">
                            {/* Image 1: Interior/Ambiance */}
                            <div className="h-64 rounded-lg overflow-hidden bg-gray-900/50 border border-gold/20 hover:border-gold/50 transition-colors shadow-lg group">
                                <div className="w-full h-full bg-gradient-to-br from-black to-forest-green group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            {/* Image 2: Coffee Brewing */}
                            <div className="h-48 rounded-lg overflow-hidden bg-gray-900/50 border border-gold/20 hover:border-gold/50 transition-colors shadow-lg group">
                                <div className="w-full h-full bg-gradient-to-tr from-brown-900 to-black group-hover:scale-110 transition-transform duration-700" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            {/* Image 3: Main Exterior/Food */}
                            <div className="h-80 rounded-lg overflow-hidden bg-gray-900/50 border border-gold/20 hover:border-gold/50 transition-colors shadow-lg group">
                                <div className="w-full h-full bg-gradient-to-bl from-forest-green to-black group-hover:scale-110 transition-transform duration-700" />
                            </div>
                            {/* Image 4: Detail Shot */}
                            <div className="h-40 rounded-lg overflow-hidden bg-gray-900/50 border border-gold/20 hover:border-gold/50 transition-colors shadow-lg group">
                                <div className="w-full h-full bg-gradient-to-br from-gold/20 to-black group-hover:scale-110 transition-transform duration-700" />
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column: Narrative & Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full lg:w-1/2"
                    >
                        <h3 className="font-display text-gold uppercase tracking-[0.2em] text-sm mb-4">
                            Our Story
                        </h3>
                        <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 leading-tight">
                            A Culinary Journey in the <br /> Heart of <span className="text-gold">Tirupati</span>
                        </h2>

                        <div className="prose prose-invert prose-lg text-cream/80 font-light mb-10">
                            <p className="mb-4">
                                Founded with a passion for bringing world-class dining to Tirupati,
                                <strong className="text-white font-medium"> The Araku Cafe</strong> is a celebration of flavors.
                                We blend the rich, aromatic heritage of Araku Valley coffee with a contemporary
                                culinary experience that spans from authentic Indian biryanis to Italian gourmet delights.
                            </p>
                            <p>
                                Whether you're here for a quick espresso, a family dinner, or a celebration,
                                our warm ambiance and commitment to quality ensure every visit is memorable.
                            </p>
                        </div>

                        <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/50 to-transparent mb-10" />

                        {/* Location & Map */}
                        <div className="space-y-8">
                            <div className="flex flex-col md:flex-row gap-8">
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-gold/10 rounded-full text-gold mt-1">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white mb-1">Our Location</h4>
                                            <p className="text-sm text-gray-400 leading-relaxed">
                                                JCMG+XH6, Municipal Office Rd,<br />
                                                Tata Nagar, Tirupati,<br />
                                                Andhra Pradesh 517501
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-gold/10 rounded-full text-gold mt-1">
                                            <Clock size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white mb-1">Opening Hours</h4>
                                            <p className="text-sm text-gray-400">
                                                Daily: 10:00 AM - 11:00 PM
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-gold/10 rounded-full text-gold mt-1">
                                            <Phone size={20} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white mb-1">Contact Us</h4>
                                            <p className="text-sm text-gray-400">
                                                +91 98765 43210
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Embedded Google Map */}
                                <div className="flex-1 h-64 rounded-lg overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-500 shadow-xl">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3877.291776978438!2d79.423456!3d13.628999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d4b0f88220993%3A0x28020822648722!2sTata%20Nagar%2C%20Tirupati%2C%20Andhra%20Pradesh%20517501!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Araku Cafe Location"
                                        className="opacity-80 hover:opacity-100 transition-opacity"
                                    ></iframe>
                                </div>
                            </div>

                            <button className="px-8 py-3 bg-transparent border border-gold text-gold font-display text-sm tracking-widest hover:bg-gold hover:text-forest-green transition-all duration-300 w-full sm:w-auto">
                                GET DIRECTIONS
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
