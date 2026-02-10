"use client";

import Link from "next/link";
import { Home, UtensilsCrossed, CalendarDays, User, ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";

export default function MobileNav() {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0f2818] border-t border-gold/20 pb-safe md:hidden">
            <div className="flex justify-around items-center h-16 px-2">
                <NavLink href="/" icon={<Home size={20} />} label="Home" active={isActive("/")} />
                <NavLink href="#menu" icon={<UtensilsCrossed size={20} />} label="Menu" active={isActive("#menu")} />

                {/* Center Action Button */}
                <div className="relative -top-5">
                    <Link href="#order" className="flex flex-col items-center justify-center w-14 h-14 rounded-full bg-gold text-[#0f2818] shadow-lg shadow-gold/20 border-4 border-[#0f2818]">
                        <ShoppingBag size={24} />
                    </Link>
                </div>

                <NavLink href="#reservations" icon={<CalendarDays size={20} />} label="Reserve" active={isActive("#reservations")} />
                <NavLink href="#profile" icon={<User size={20} />} label="Profile" active={isActive("#profile")} />
            </div>
        </div>
    );
}

function NavLink({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
    return (
        <Link
            href={href}
            className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-colors ${active ? "text-gold" : "text-gray-400 hover:text-white"}`}
        >
            {icon}
            <span className="text-[10px] font-medium tracking-wide">{label}</span>
        </Link>
    );
}
