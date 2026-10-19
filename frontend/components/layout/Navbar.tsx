"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from 'next/link';

export default function Navbar() {
  const pathName = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <header ref={navRef} className="bg-black text-white">
      <div className="relative flex max-w-6xl mx-auto justify-between items-center gap-4 p-4">
        {/* Logo */}
        <Link href="/"><h1 className="text-3xl font-bold hover:text-gray-400">SheBuggin</h1></Link>

        {/* Middle Nav links */}
        <nav className="hidden md:flex gap-6 text-md">
          <Link href="/" className="hover:text-gray-400">Home</Link>
          <Link href="/incidents" className={`link ${pathName === '/incidents' ? 'text-blue-600' : 'hover:text-gray-400'}`}>Incidents</Link>
          <Link href="/" className="hover:text-gray-400">Contact</Link>
        </nav>

        {/* User Actions */}
        <div className="flex gap-4">
          <Link href="/profile" className="hidden md:block hover:text-gray-400">
            Profile
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden hover:bg-gray-900 hover:ring-1 hover:ring-gray-500 p-1 rounded-lg" type="button" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu" aria-expanded={isMenuOpen}>
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        {isMenuOpen && (
          <div className="absolute right-0 top-full z-10 -translate-y-4">
            <div className="flex w-40 flex-col gap-1 rounded-lg border border-gray-700 bg-gray-900 p-2">
              <Link href="/" className="block rounded-md px-3 py-2 hover:bg-gray-800" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link href="/incidents" className="block rounded-md px-3 py-2 hover:bg-gray-800" onClick={() => setIsMenuOpen(false)}>Incidents</Link>
              <Link href="/" className="block rounded-md px-3 py-2 hover:bg-gray-800" onClick={() => setIsMenuOpen(false)}>Contact</Link>
              <Link href="/profile" className="block rounded-md px-3 py-2 hover:bg-gray-800" onClick={() => setIsMenuOpen(false)}>Profile</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}