// components/Header.tsx
"use client";

import Link from "next/link";
import { ShoppingCart, Menu, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { useCart } from "@/app/store/cartStore";
import { useSiteConfig } from "@/app/store/siteConfigStore";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Header() {
  const { getTotalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { config } = useSiteConfig();
  const [mounted, setMounted] = useState(false);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    setMounted(true);
    setTotalItems(getTotalItems());
  }, [getTotalItems]);

  useEffect(() => {
    // Update totalItems when cart changes
    const updateTotalItems = () => {
      setTotalItems(getTotalItems());
    };
    updateTotalItems();
    // Listen to storage changes (when cart updates)
    window.addEventListener("storage", updateTotalItems);
    return () => window.removeEventListener("storage", updateTotalItems);
  }, [getTotalItems]);

  // Removed menu items as requested

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md"
    >
      <div className="container mx-auto px-4 content-max-width">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center"
          >
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full  shadow-md bg-white">
                <Image
                  src={config.logo || "/images/logo/logo.png"}
                  alt={config.brandName || "Logo cửa hàng cá cảnh"}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-slate-900">
                  {config.brandName}
                </h1>
                <p className="text-xs text-slate-500 -mt-1">
                  {config.brandTagline}
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Menu - Removed as requested */}

          {/* Right actions */}
          <div className="flex items-center gap-3">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={`tel:${config.headerHotline.replace(/\s/g, "")}`}
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>Hotline: {config.headerHotline}</span>
            </motion.a>

            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative"
            >
              <Link
                href="/cart"
                className="relative inline-block rounded-full border border-slate-200 p-2 hover:bg-slate-50 transition-colors"
              >
                <ShoppingCart className="w-6 h-6 text-slate-800" />
                <AnimatePresence>
                  {mounted && totalItems > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] font-semibold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 leading-none"
                    >
                      {totalItems > 99 ? "99+" : totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            </motion.div>

            {/* Mobile Menu Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="lg:hidden rounded-full border border-slate-200 p-2 hover:bg-slate-50 transition-colors"
            >
              <Menu className="w-6 h-6 text-slate-800" />
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu - Removed as requested */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden overflow-hidden border-t border-slate-200"
            >
              <div className="py-3">
                <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-3 text-xs text-slate-700">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <span>{config.headerHotline}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
