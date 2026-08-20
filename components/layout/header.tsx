"use client";

/**
 * BURKA WORLD — Header Component
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Luxury
 * Royal Black, Gold & Scarlet Crimson
 */

import Link from "next/link";
import Image from "next/image";
import { User, X } from "lucide-react";
import { useState, useEffect } from "react";
import { MobileNav } from "./mobile-nav";
import { CartButton } from "./cart-button";
import { SearchBar } from "./search-bar";
import { MegaMenu } from "../storefront/mega-menu";

const navLinks = [
  { href: "/collections/dubai-cherry-abayas", label: "Dubai Cherry" },
  { href: "/collections/shimmer-silk-luxury", label: "Shimmer Silk" },
  { href: "/collections/koti-kimono-abayas", label: "Koti & Kimono" },
  { href: "/collections/zari-karchupi-party-wear", label: "Party Abayas" },
  { href: "/collections/geometric-zip-abayas", label: "Geometric & Zip" },
  { href: "/about", label: "About Us" },
];

const megaMenuData: Record<
  string,
  {
    categories: { label: string; href: string }[];
    styles: { label: string; href: string }[];
    featured: { title: string; subtitle: string; image: string; href: string };
  }
> = {
  "Dubai Cherry": {
    categories: [
      { label: "Shop All Dubai Cherry", href: "/collections/dubai-cherry-abayas" },
      { label: "Slate Blue Floral Abaya", href: "/products/slate-blue-floral-dubai-cherry-abaya" },
      { label: "Classic Black Dubai Cherry", href: "/collections/dubai-cherry-abayas" },
      { label: "Summer Lightweight Abayas", href: "/collections/dubai-cherry-abayas" },
    ],
    styles: [
      { label: "Daily Casual Modest Wear", href: "/collections/dubai-cherry-abayas" },
      { label: "Embroidered Sleeve Abayas", href: "/collections/dubai-cherry-abayas" },
      { label: "A-Line Loose Fit Cut", href: "/collections/dubai-cherry-abayas" },
    ],
    featured: {
      title: "Original Dubai Cherry Edition",
      subtitle: "Imported breathable fabric with exquisite embroidery — From ৳2,950",
      image: "/images/burkaworld/slate-blue-floral.jpg",
      href: "/collections/dubai-cherry-abayas",
    },
  },
  "Shimmer Silk": {
    categories: [
      { label: "Shop All Shimmer Silk", href: "/collections/shimmer-silk-luxury" },
      { label: "Metallic Lilac Pearl Work", href: "/products/metallic-lilac-shimmer-silk-pearl-abaya" },
      { label: "Dusty Peach Handwork Abaya", href: "/products/dusty-peach-shimmer-silk-handwork-abaya" },
      { label: "Pastel Ice Blue Floral", href: "/products/pastel-ice-blue-shimmer-silk-floral-abaya" },
      { label: "Lavender Purple Royal Abaya", href: "/products/lavender-purple-shimmer-silk-royal-abaya" },
    ],
    styles: [
      { label: "Pearl & Stone Hand Embellished", href: "/collections/shimmer-silk-luxury" },
      { label: "Reception & Wedding Guest Abayas", href: "/collections/shimmer-silk-luxury" },
    ],
    featured: {
      title: "Royal Shimmer Silk Party Pret",
      subtitle: "Opulent silk shine with hand-embroidered pearl floral motifs",
      image: "/images/burkaworld/metallic-lilac-shimmer.jpg",
      href: "/collections/shimmer-silk-luxury",
    },
  },
  "Koti & Kimono": {
    categories: [
      { label: "Shop All Koti Sets", href: "/collections/koti-kimono-abayas" },
      { label: "Cherry Blossom Embroidered Koti", href: "/products/cherry-blossom-embroidered-koti-abaya" },
      { label: "Layered Kimono Modest Sets", href: "/collections/koti-kimono-abayas" },
    ],
    styles: [
      { label: "2-Piece Open Front Koti Abaya", href: "/collections/koti-kimono-abayas" },
      { label: "Contrasting Inner & Outer Coats", href: "/collections/koti-kimono-abayas" },
    ],
    featured: {
      title: "Modern Koti & Overlay Abayas",
      subtitle: "Flattering 2-piece silhouette with delicate floral branches",
      image: "/images/burkaworld/cherry-blossom-koti.jpg",
      href: "/collections/koti-kimono-abayas",
    },
  },
  "Party Abayas": {
    categories: [
      { label: "Shop All Party Abayas", href: "/collections/zari-karchupi-party-wear" },
      { label: "Royal Blue & Gold Zari Karchupi", href: "/products/royal-blue-gold-zari-karchupi-abaya" },
      { label: "Champagne Gold Stone Zip", href: "/products/champagne-gold-stone-zip-abaya" },
    ],
    styles: [
      { label: "Heavy Zari Needlework", href: "/collections/zari-karchupi-party-wear" },
      { label: "Bridal Modest Abayas", href: "/collections/zari-karchupi-party-wear" },
    ],
    featured: {
      title: "Exclusive Zari & Karchupi Collection",
      subtitle: "Royal blue and antique gold threadwork for festive occasions",
      image: "/images/burkaworld/royal-blue-zari.jpg",
      href: "/collections/zari-karchupi-party-wear",
    },
  },
};

export function Header({ settings = {} }: { settings?: Record<string, unknown> }) {
  const [showAnnouncement, setShowAnnouncement] = useState(false);

  useEffect(() => {
    const isDismissed = localStorage.getItem("bw_announcement_dismissed");
    if (!isDismissed) {
      const timer = setTimeout(() => setShowAnnouncement(true), 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismissAnnouncement = () => {
    setShowAnnouncement(false);
    localStorage.setItem("bw_announcement_dismissed", "true");
  };

  const freeShippingThreshold = Number(settings.free_shipping_threshold || 5000);
  const announcementText =
    `✨ BURKA WORLD Finlay Square — 100% Original Dubai Cherry Abayas | Free Express Delivery on orders over ৳${freeShippingThreshold.toLocaleString()} | Cash on Delivery Nationwide`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-xl supports-[backdrop-filter]:bg-white/90 border-b border-[#0c0c0e]/10 shadow-sm transition-all duration-300">
      {/* Brand Announcement Bar */}
      {showAnnouncement && (
        <div className="bg-[#0c0c0e] text-[#fcfaf6] border-b border-[#d4af37]/30 text-center text-[9.5px] md:text-[10.5px] font-semibold tracking-[0.14em] md:tracking-[0.18em] uppercase py-2 md:py-2.5 px-6 relative">
          <p className="flex items-center justify-center gap-1.5 md:gap-2 truncate">
            <span className="text-[#d4af37] shrink-0">✦</span>
            <span className="md:hidden truncate">BURKA WORLD • FINLAY SQUARE • CASH ON DELIVERY</span>
            <span className="hidden md:inline">{announcementText}</span>
            <span className="text-[#d4af37] shrink-0">✦</span>
          </p>
          <button
            onClick={dismissAnnouncement}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#fcfaf6]/70 hover:text-[#fcfaf6] transition-colors p-1 cursor-pointer"
            aria-label="Close announcement"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Header */}
      <div className="relative">
        <div className="container mx-auto px-6 md:px-12 static">
          <div className="flex h-[72px] items-center justify-between">
            {/* Left: Mobile menu + Brand Logo + Name */}
            <div className="flex items-center gap-4">
              <MobileNav links={navLinks} />
              <Link href="/" className="flex items-center gap-3 group">
                <div className="relative">
                  <Image
                    src={typeof settings?.store_logo === "string" && settings.store_logo ? settings.store_logo : "/images/burkaworld/logo.jpg"}
                    alt="BURKA WORLD"
                    width={46}
                    height={46}
                    className="h-11 w-11 object-cover rounded-full ring-2 ring-[#d4af37]/50 group-hover:ring-[#d4af37] transition-all duration-300"
                  />
                </div>
                <div className="hidden sm:block">
                  <div className="flex items-center gap-1">
                    <span className="text-[14px] font-black tracking-[0.1em] text-[#0c0c0e] leading-tight uppercase font-heading">
                      BURKA
                    </span>
                    <span className="text-[14px] font-black tracking-[0.1em] text-[#dc2626] leading-tight uppercase font-heading">
                      WORLD
                    </span>
                  </div>
                  <p className="text-[9px] font-semibold tracking-[0.2em] text-[#d4af37] uppercase">
                    Finlay Square • Chittagong
                  </p>
                </div>
              </Link>
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8 static" aria-label="Main navigation">
              {navLinks.map((link) => {
                const hasMegaMenu = link.label in megaMenuData;
                const menu = megaMenuData[link.label];

                if (hasMegaMenu && menu) {
                  return (
                    <MegaMenu key={link.href} label={link.label} href={link.href} data={menu} />
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    prefetch={true}
                    className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#141414]/80 hover:text-[#d4af37] py-6 block transition-colors relative after:absolute after:bottom-1.5 after:left-0 after:w-full after:h-[1.5px] after:bg-[#d4af37] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Search + Cart + User */}
            <div className="flex items-center gap-1.5">
              <SearchBar />
              <CartButton />
              <Link
                href="/account"
                className="flex items-center justify-center size-10 rounded-full text-[#0c0c0e]/70 hover:text-[#0c0c0e] hover:bg-[#f5f3ec] transition-all"
                aria-label="My account"
              >
                <User className="h-5 w-5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

