"use client";

import { useRef, useEffect } from "react";
import { Category } from "@/data/menuItems";

interface MenuCategoryNavProps {
    categories: Category[];
    activeCategory: Category | "All";
    onCategorySelect: (category: Category | "All") => void;
}

export default function MenuCategoryNav({
    categories,
    activeCategory,
    onCategorySelect,
}: MenuCategoryNavProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    return (
        <div className="sticky top-0 z-40 w-full bg-forest-green/95 backdrop-blur-md border-b border-white/10 shadow-lg">
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto py-4 px-4 md:px-8 gap-6 no-scrollbar"
            >
                <button
                    onClick={() => onCategorySelect("All")}
                    className={`flex-shrink-0 relative pb-2 text-sm font-display tracking-widest uppercase transition-colors duration-300 ${activeCategory === "All" ? "text-gold" : "text-cream/70 hover:text-cream"
                        }`}
                >
                    All Items
                    {activeCategory === "All" && (
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold" />
                    )}
                </button>

                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => onCategorySelect(category)}
                        className={`flex-shrink-0 relative pb-2 text-sm font-display tracking-widest uppercase transition-colors duration-300 ${activeCategory === category ? "text-gold" : "text-cream/70 hover:text-cream"
                            }`}
                    >
                        {category}
                        {activeCategory === category && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gold" />
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}
