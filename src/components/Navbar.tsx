"use client";

import { useState } from "react";
import { Search, Bell, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Discover", href: "/discover" },
  { label: "Communities", href: "/communities" },
  { label: "World Cup", href: "/worldcup", indicator: true },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-warm-gray-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 -ml-2 text-navy"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo - bird icon replaces the A in SKYLARK, like the original branding */}
          <a href="/" className="flex items-center md:mr-10">
            <span className="flex items-center">
              <img src="/images/skylark-logo.svg" alt="Skylark" className="h-8 w-auto" style={{filter: "invert(1) hue-rotate(180deg)"}} />
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-3 py-2 text-sm font-medium text-text-secondary hover:text-navy transition-colors rounded-lg hover:bg-warm-gray"
              >
                {link.label}
                {link.indicator && (
                  <span className="absolute top-1.5 right-1 h-2 w-2 rounded-full bg-atl-red" />
                )}
              </a>
            ))}
            <a
              href="/business"
              className="ml-2 px-4 py-1.5 text-sm font-medium text-navy bg-gold/20 text-gold-dark rounded-full hover:bg-gold/30 transition-colors"
            >
              For Business
            </a>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            <button
              className="p-2 text-text-secondary hover:text-navy hover:bg-warm-gray rounded-lg transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <button
              className="relative p-2 text-text-secondary hover:text-navy hover:bg-warm-gray rounded-lg transition-colors"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-atl-red" />
            </button>
            <div className="ml-1 h-8 w-8 rounded-full bg-gold flex items-center justify-center text-white text-sm font-semibold cursor-pointer">
              S
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-warm-gray-dark bg-white px-4 pb-4 pt-2">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-text-secondary hover:text-navy hover:bg-warm-gray rounded-lg transition-colors"
              >
                {link.label}
                {link.indicator && (
                  <span className="h-2 w-2 rounded-full bg-atl-red" />
                )}
              </a>
            ))}
            <a
              href="/business"
              className="mt-2 inline-flex w-fit px-4 py-1.5 text-sm font-medium text-gold-dark bg-gold/20 rounded-full"
            >
              For Business
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
