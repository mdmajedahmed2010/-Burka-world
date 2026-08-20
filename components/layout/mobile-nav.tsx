"use client";

/**
 * BURKA WORLD — Mobile Navigation Overlay
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Luxury
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, User, ChevronDown, ChevronUp } from "lucide-react";
import Image from "next/image";
import { createPortal } from "react-dom";
import { useCartStore } from "@/store/cart-store";

interface MobileNavProps {
    links: { href: string; label: string }[];
}

export function MobileNav({ links }: MobileNavProps) {
    const [open, setOpen] = useState(false);
    const [activeAccordion, setActiveAccordion] = useState<string | null>(null);
    
    // Read cart items count dynamically from Zustand store
    const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));

    // Prevent background body scroll when the overlay is active
    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    const toggleAccordion = (label: string) => {
        setActiveAccordion(activeAccordion === label ? null : label);
    };

    // Subcategories structured for BURKA WORLD
    const categoriesWithSubs: Record<string, string[]> = {
        "Dubai Cherry": ["Shop All Dubai Cherry", "Slate Blue Floral", "Classic Black Dubai Cherry", "Daily Modest Abaya"],
        "Shimmer Silk": ["Shop All Shimmer Silk", "Metallic Lilac Pearl", "Dusty Peach Handwork", "Pastel Ice Blue", "Lavender Purple"],
        "Koti & Kimono": ["Shop All Koti Sets", "Cherry Blossom Koti", "Layered Kimono Abayas"],
        "Party Abayas": ["Shop All Party Abayas", "Royal Blue & Gold Zari", "Champagne Gold Stone Zip", "Bridal Abayas"],
        "Geometric & Zip": ["Shop All Geometric Abayas", "Greek Key Motif", "Front-Zip Casuals"],
    };

    return (
        <>
            {/* Minimal line trigger button */}
            <button
                onClick={() => setOpen(true)}
                className="lg:hidden flex items-center justify-center size-10 text-foreground/80 hover:bg-neutral-100 rounded-full transition-all duration-200"
                aria-label="Open navigation menu"
            >
                <Menu className="h-6 w-6" strokeWidth={1.75} />
            </button>

            {/* Premium Full-Screen Navigation Panel Overlay */}
            {open && typeof document !== "undefined" && createPortal(
                <div className="fixed top-0 left-0 w-screen h-[100dvh] bg-white z-[9999] flex flex-col overflow-y-auto animate-slide-up">
                    {/* Header bar within overlay */}
                    <div className="flex h-16 items-center justify-between px-6 border-b border-border/50 bg-white">
                        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
                            <Image
                                src="/images/burkaworld/logo.jpg"
                                alt="BURKA WORLD"
                                width={36}
                                height={36}
                                className="h-9 w-9 object-cover rounded-full ring-2 ring-[#d4af37]/40"
                            />
                            <div className="flex flex-col">
                                <div className="flex items-center gap-1 leading-none">
                                    <span className="font-heading text-sm font-black tracking-tight text-[#0c0c0e] uppercase">BURKA</span>
                                    <span className="font-heading text-sm font-black tracking-tight text-[#dc2626] uppercase">WORLD</span>
                                </div>
                                <span className="text-[9px] font-semibold tracking-widest text-[#d4af37] uppercase mt-0.5">Finlay Square • Chittagong</span>
                            </div>
                        </Link>
                        
                        <button
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-center size-10 text-foreground hover:bg-neutral-100 rounded-full transition-all duration-200 cursor-pointer"
                            aria-label="Close navigation menu"
                        >
                            <X className="h-6 w-6" strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Touch-Optimized Accordion Navigation Links */}
                    <nav className="flex-1 px-6 py-4" aria-label="Mobile navigation">
                        <div className="flex flex-col">
                            {links.map((link) => {
                                const hasSubCategories = link.label in categoriesWithSubs;
                                const isAccordionActive = activeAccordion === link.label;

                                return (
                                    <div key={link.href} className="border-b border-border/40">
                                        {hasSubCategories ? (
                                            <div>
                                                <button
                                                    onClick={() => toggleAccordion(link.label)}
                                                    className="w-full min-h-[56px] py-4 flex justify-between items-center text-[15px] font-semibold tracking-wide text-foreground hover:text-accent transition-colors"
                                                    aria-expanded={isAccordionActive}
                                                >
                                                    {link.label}
                                                    {isAccordionActive ? (
                                                        <ChevronUp className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                                                    ) : (
                                                        <ChevronDown className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                                                    )}
                                                </button>
                                                
                                                {/* Expandable Category Sub-menus */}
                                                {isAccordionActive && (
                                                    <div className="pl-4 pb-5 flex flex-col gap-4 animate-slide-down">
                                                        {(categoriesWithSubs[link.label] ?? []).map((subLabel) => {
                                                            const isShopAll = subLabel.toLowerCase().startsWith("shop all");
                                                            const urlParam = isShopAll ? "" : `?filter=${subLabel.toLowerCase().replace(/\s+/g, "-")}`;
                                                            return (
                                                                <Link
                                                                    key={subLabel}
                                                                    href={`${link.href}${urlParam}`}
                                                                    onClick={() => setOpen(false)}
                                                                    className="text-[14px] text-muted-foreground hover:text-foreground transition-colors font-medium py-1"
                                                                >
                                                                    {subLabel}
                                                                </Link>
                                                            );
                                                        })}
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <Link
                                                href={link.href}
                                                onClick={() => setOpen(false)}
                                                className="w-full min-h-[56px] py-4 flex items-center text-[15px] font-semibold tracking-wide text-foreground hover:text-accent transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Extra brand & utility links */}
                        <div className="flex flex-col gap-4 mt-8 pr-2">
                            <Link
                                href="/track-order"
                                onClick={() => setOpen(false)}
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Track My Order
                            </Link>
                            <Link
                                href="/about"
                                onClick={() => setOpen(false)}
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Our Showroom & Story
                            </Link>
                            <Link
                                href="/contact"
                                onClick={() => setOpen(false)}
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Contact & Support
                            </Link>
                        </div>
                    </nav>

                    {/* Premium action cards in footer (native-app aesthetic) */}
                    <div className="px-6 py-6 border-t border-border bg-[#fdfbf7] grid grid-cols-2 gap-4 mt-auto">
                        <Link
                            href="/account"
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-center gap-2 h-12 bg-white border border-border text-sm font-medium text-foreground hover:border-foreground rounded-sm transition-colors shadow-sm"
                        >
                            <User className="h-4 w-4 text-muted-foreground" strokeWidth={1.5} />
                            My Account
                        </Link>
                        <Link
                            href="/cart"
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-center gap-2 h-12 bg-[#0c0c0e] text-[#d4af37] text-sm font-bold hover:bg-black rounded-sm transition-colors shadow-sm"
                        >
                            <ShoppingBag className="h-4 w-4 text-[#d4af37]" strokeWidth={1.5} />
                            Bag ({cartCount})
                        </Link>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
}

