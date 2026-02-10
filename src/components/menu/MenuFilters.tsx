"use client";

import { Search, Filter } from "lucide-react";

interface MenuFiltersProps {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    showVegOnly: boolean;
    setShowVegOnly: (show: boolean) => void;
    showNonVegOnly: boolean;
    setShowNonVegOnly: (show: boolean) => void;
    showBestsellers: boolean;
    setShowBestsellers: (show: boolean) => void;
}

export default function MenuFilters({
    searchQuery,
    setSearchQuery,
    showVegOnly,
    setShowVegOnly,
    showNonVegOnly,
    setShowNonVegOnly,
    showBestsellers,
    setShowBestsellers,
}: MenuFiltersProps) {
    return (
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50 h-4 w-4" />
                <input
                    type="text"
                    placeholder="Search for dishes..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-black/20 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold/50 transition-colors"
                />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3 justify-center">
                {/* Veg Toggle */}
                <button
                    onClick={() => {
                        setShowVegOnly(!showVegOnly);
                        if (!showVegOnly) setShowNonVegOnly(false); // Mutually exclusive
                    }}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold font-display tracking-wider border transition-all ${showVegOnly
                            ? "bg-green-900/40 border-green-500 text-green-400"
                            : "border-white/10 text-cream/50 hover:border-white/30"
                        }`}
                >
                    <div className={`w-2 h-2 rounded-full ${showVegOnly ? "bg-green-400" : "bg-cream/30"}`} />
                    VEG
                </button>

                {/* Non-Veg Toggle */}
                <button
                    onClick={() => {
                        setShowNonVegOnly(!showNonVegOnly);
                        if (!showNonVegOnly) setShowVegOnly(false); // Mutually exclusive
                    }}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold font-display tracking-wider border transition-all ${showNonVegOnly
                            ? "bg-red-900/40 border-red-500 text-red-400"
                            : "border-white/10 text-cream/50 hover:border-white/30"
                        }`}
                >
                    <div className={`w-2 h-2 rounded-full ${showNonVegOnly ? "bg-red-400" : "bg-cream/30"}`} />
                    NON-VEG
                </button>

                {/* Bestseller Toggle */}
                <button
                    onClick={() => setShowBestsellers(!showBestsellers)}
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold font-display tracking-wider border transition-all ${showBestsellers
                            ? "bg-gold/20 border-gold text-gold"
                            : "border-white/10 text-cream/50 hover:border-white/30"
                        }`}
                >
                    ★ BESTSELLERS
                </button>
            </div>
        </div>
    );
}
