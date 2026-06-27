"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import { MusicControl } from "@/components/ui/MusicControl";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(250, 250, 250, 0)", "rgba(250, 250, 250, 0.72)"]
  );

  const backdropBlur = useTransform(scrollY, [0, 50], ["blur(0px)", "blur(20px)"]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      style={{
        backgroundColor,
        backdropFilter: backdropBlur,
        WebkitBackdropFilter: backdropBlur,
      }}
      className={`fixed top-0 z-sticky w-full transition-all duration-500 ${
        isScrolled ? "border-b border-neutral-200/40" : ""
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex h-[60px] items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="group relative z-10"
            aria-label="Home"
          >
            <span className="text-[22px] font-medium tracking-tight text-neutral-950 transition-opacity duration-200 group-hover:opacity-60">
              MIKASA
            </span>
          </Link>

          {/* Music Control */}
          <MusicControl />
        </div>
      </div>
    </motion.nav>
  );
}
