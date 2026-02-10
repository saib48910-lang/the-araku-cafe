"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowRight, CreditCard, Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#0f2818] text-cream pt-20 pb-10 border-t border-gold/20">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* COLUMN 1: BRAND */}
                    <div className="space-y-6">
                        <div>
                            <h2 className="font-serif text-3xl font-bold text-cream">The Araku Cafe</h2>
                            <p className="text-gold text-xs tracking-widest uppercase mt-1">Where Flavors Meet Elegance</p>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Experience the authentic flavors of Araku Valley in a premium setting.
                            We bring you a culinary journey that blends tradition with modern luxury.
                        </p>
                        <div className="flex gap-4">
                            <SocialLink icon={<Instagram size={18} />} href="#" label="Instagram" />
                            <SocialLink icon={<Facebook size={18} />} href="#" label="Facebook" />
                            <SocialLink icon={<Twitter size={18} />} href="#" label="Twitter" />
                        </div>
                    </div>

                    {/* COLUMN 2: QUICK LINKS */}
                    <div>
                        <h3 className="font-display text-gold uppercase tracking-widest text-sm font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            <FooterLink href="/" label="Home" />
                            <FooterLink href="#menu" label="Menu" />
                            <FooterLink href="#about" label="About Us" />
                            <FooterLink href="#reservations" label="Reservations" />
                            <FooterLink href="#order" label="Order Online" />
                            <FooterLink href="#gallery" label="Gallery" />
                            <FooterLink href="#contact" label="Contact" />
                        </ul>
                    </div>

                    {/* COLUMN 3: MENU HIGHLIGHTS */}
                    <div>
                        <h3 className="font-display text-gold uppercase tracking-widest text-sm font-bold mb-6">Menu Highlights</h3>
                        <ul className="space-y-3 text-sm">
                            <FooterLink href="#menu" label="Signature Biryanis" />
                            <FooterLink href="#menu" label="Wood-Fired Pizzas & Pasta" />
                            <FooterLink href="#menu" label="Crispy Starters" />
                            <FooterLink href="#menu" label="Artisan Beverages" />
                            <FooterLink href="#menu" label="Decadent Desserts" />
                            <li className="pt-2">
                                <Link href="#menu" className="text-gold hover:text-white transition-colors flex items-center gap-1 font-bold text-xs">
                                    VIEW FULL MENU <ArrowRight size={12} />
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* COLUMN 4: CONTACT INFO */}
                    <div>
                        <h3 className="font-display text-gold uppercase tracking-widest text-sm font-bold mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start gap-3 group cursor-pointer">
                                <MapPin size={18} className="text-gold flex-shrink-0 mt-0.5 group-hover:animate-bounce" />
                                <span className="group-hover:text-white transition-colors">
                                    JCMG+XH6, Municipal Office Rd,<br />
                                    Tata Nagar, Tirupati,<br />
                                    Andhra Pradesh 517501
                                </span>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <Phone size={18} className="text-gold flex-shrink-0" />
                                <span className="group-hover:text-white transition-colors">+91 98765 43210</span>
                            </li>
                            <li className="flex items-center gap-3 group">
                                <Mail size={18} className="text-gold flex-shrink-0" />
                                <a href="mailto:hello@arakucafe.com" className="group-hover:text-white transition-colors">hello@arakucafe.com</a>
                            </li>
                            <li className="pt-2">
                                <p className="text-xs text-gold mb-1 uppercase tracking-wider">Opening Hours</p>
                                <p>Mon - Sun: 11:00 AM - 11:00 PM</p>
                            </li>
                            <li className="pt-2">
                                <button className="border border-gold text-gold px-6 py-2 rounded-full text-xs font-bold tracking-wider hover:bg-gold hover:text-[#0f2818] transition-all">
                                    GET DIRECTIONS
                                </button>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Newsletter Section - Full Width */}
                <div className="border-t border-gold/10 pt-10 pb-10 mb-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-black/20 p-8 rounded-2xl border border-white/5">
                        <div className="text-center md:text-left">
                            <h3 className="font-serif text-xl text-white mb-2">Join Our Culinary Community</h3>
                            <p className="text-gray-400 text-sm">Subscribe for exclusive offers, new menu launches, and more.</p>
                        </div>
                        <div className="flex w-full md:w-auto gap-2">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/5 border border-white/10 rounded-full px-6 py-3 text-sm text-white focus:outline-none focus:border-gold w-full md:w-64"
                            />
                            <button className="bg-gold text-[#0f2818] px-6 py-3 rounded-full font-bold text-sm hover:bg-white transition-colors">
                                SUBSCRIBE
                            </button>
                        </div>
                    </div>
                </div>

                {/* BOTTOM BAR */}
                <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>© {new Date().getFullYear()} The Araku Cafe. All rights reserved.</p>

                    <div className="flex items-center gap-6">
                        <Link href="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-gold transition-colors">Terms & Conditions</Link>
                    </div>

                    <div className="flex items-center gap-2">
                        <span>Designed with</span>
                        <Heart size={10} className="text-red-500 fill-red-500" />
                        <span>in Tirupati</span>
                    </div>

                    <div className="flex gap-3 opacity-60">
                        {/* Mock Payment Icons */}
                        <div className="w-8 h-5 bg-white/10 rounded-sm flex items-center justify-center"><span className="text-[8px] font-bold">VISA</span></div>
                        <div className="w-8 h-5 bg-white/10 rounded-sm flex items-center justify-center"><span className="text-[8px] font-bold">MC</span></div>
                        <div className="w-8 h-5 bg-white/10 rounded-sm flex items-center justify-center"><span className="text-[8px] font-bold">UPI</span></div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ icon, href, label }: { icon: React.ReactNode, href: string, label: string }) {
    return (
        <a
            href={href}
            aria-label={label}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-gold hover:text-[#0f2818] transition-all duration-300 border border-transparent hover:border-gold"
        >
            {icon}
        </a>
    );
}

function FooterLink({ href, label }: { href: string, label: string }) {
    return (
        <li>
            <Link href={href} className="text-gray-400 hover:text-gold transition-colors block py-0.5">
                {label}
            </Link>
        </li>
    )
}
