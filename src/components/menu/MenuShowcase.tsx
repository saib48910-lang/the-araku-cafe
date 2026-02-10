"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems, Category, MenuItem } from "@/data/menuItems";
import MenuCategoryNav from "./MenuCategoryNav";
import Image from "next/image";
import MenuFilters from "./MenuFilters";
import MenuItemModal from "./MenuItemModal";
import { Plus, Check } from "lucide-react";

// Update categories based on user request order
const categories: Category[] = [
    "Rice & Biryani",
    "Starters",
    "Fried Rice",
    "Pizza & Pasta",
    "Burgers & Sandwiches",
    "Snacks & Maggi",
    "Momos",
    "Ice Creams",
    "Salads",
    "Cakes",
    "Beverages",
];

export default function MenuShowcase() {
    const [activeCategory, setActiveCategory] = useState<Category | "All">("Rice & Biryani"); // Default to first category
    const [searchQuery, setSearchQuery] = useState("");
    const [showVegOnly, setShowVegOnly] = useState(false);
    const [showNonVegOnly, setShowNonVegOnly] = useState(false);
    const [showBestsellers, setShowBestsellers] = useState(false);
    const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

    // Filter Logic
    const filteredItems = useMemo(() => {
        return menuItems.filter((item) => {
            // Category Filter
            if (activeCategory !== "All" && item.category !== activeCategory) return false;

            // Text Search
            if (
                searchQuery &&
                !item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
                !item.description.toLowerCase().includes(searchQuery.toLowerCase())
            ) {
                return false;
            }

            // Veg/Non-Veg Filter
            if (showVegOnly && !item.isVeg) return false;
            if (showNonVegOnly && item.isVeg) return false;

            // Bestseller Filter
            if (showBestsellers && !item.isBestseller) return false;

            return true;
        });
    }, [activeCategory, searchQuery, showVegOnly, showNonVegOnly, showBestsellers]);

    return (
        <section id="menu" className="relative min-h-screen bg-forest-green text-cream pb-20">
            {/* Sticky Category Nav */}
            <MenuCategoryNav
                categories={categories}
                activeCategory={activeCategory}
                onCategorySelect={setActiveCategory}
            />

            <div className="max-w-7xl mx-auto px-4 md:px-8 pt-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-4xl md:text-5xl font-bold mb-4"
                    >
                        Explore Our Menu
                    </motion.h2>
                    <p className="text-cream/70 font-light max-w-2xl mx-auto">
                        From aromatic biryanis to decadent desserts, discover the flavors of Araku.
                    </p>
                </div>

                {/* Filters */}
                <MenuFilters
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    showVegOnly={showVegOnly}
                    setShowVegOnly={setShowVegOnly}
                    showNonVegOnly={showNonVegOnly}
                    setShowNonVegOnly={setShowNonVegOnly}
                    showBestsellers={showBestsellers}
                    setShowBestsellers={setShowBestsellers}
                />

                {/* Menu Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.length > 0 ? (
                            filteredItems.map((item) => (
                                <MenuCard
                                    key={item.id}
                                    item={item}
                                    onClick={() => setSelectedItem(item)}
                                />
                            ))
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="col-span-full text-center py-20 text-cream/50 italic"
                            >
                                No items found. Try adjusting your filters.
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Quick View Modal */}
            <MenuItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        </section>
    );
}

function MenuCard({ item, onClick }: { item: MenuItem; onClick: () => void }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -5 }}
            onClick={onClick}
            className="group relative bg-black/20 rounded-xl overflow-hidden border border-white/5 hover:border-gold/50 transition-all cursor-pointer shadow-lg hover:shadow-gold/10"
        >
            {/* Image */}
            <div className="relative h-56 w-full overflow-hidden bg-gray-900/50">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                {/* Image */}
                <div className="absolute inset-0 z-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
                    {item.isArakuSpecial && (
                        <span className="flex items-center gap-1 bg-gold text-forest-green text-[10px] font-bold px-2 py-1 rounded-sm shadow-md">
                            <span>👑</span> SPECIAL
                        </span>
                    )}
                    {item.isBestseller && (
                        <span className="bg-orange-600 text-white text-[10px] font-bold px-2 py-1 rounded-sm shadow-md">
                            ★ BESTSELLER
                        </span>
                    )}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-serif text-lg font-bold text-cream group-hover:text-gold transition-colors pr-8">
                        {item.name}
                    </h3>
                    <div className={`mt-1 flex-shrink-0 w-4 h-4 border ${item.isVeg ? "border-green-500" : "border-red-500"} flex items-center justify-center rounded-[2px]`}>
                        <div className={`w-2 h-2 rounded-full ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                    </div>
                </div>

                <p className="text-gray-400 text-xs font-light leading-relaxed mb-4 line-clamp-2">
                    {item.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="font-display text-gold font-bold text-lg">
                        ₹{item.price.toFixed(2)}
                    </span>
                    <button className="flex items-center gap-1 text-xs font-bold text-cream bg-white/10 px-3 py-1.5 rounded-full hover:bg-gold hover:text-forest-green transition-colors">
                        <Plus size={14} />
                        ADD
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
