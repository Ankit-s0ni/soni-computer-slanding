'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Monitor, Menu, X, MapPin } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/sales', label: 'Sales' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-md border-b border-emerald-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="p-2 bg-emerald-500/20 rounded-lg group-hover:bg-emerald-500/30 transition-all duration-300">
              <img 
                src="/favicon.png" 
                alt="Soni Computers Logo" 
                className="h-6 w-6 object-contain"
              />
            </div>
            <span className="text-xl font-bold text-white">Soni Computers</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  pathname === link.href
                    ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/50'
                    : 'text-gray-300 hover:bg-emerald-500/20 hover:text-emerald-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://maps.google.com/maps?q=Soni+Computer,+Narkatiaganj,+West+Champaran,+Bihar+845455"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <MapPin className="h-4 w-4" />
              <span>Get Location</span>
            </a>
            <a
              href="https://wa.me/919430688666"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
            >
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 bg-white/10 backdrop-blur-md rounded-lg mt-2 border border-emerald-500/20">
            <div className="flex flex-col space-y-2 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    pathname === link.href
                      ? 'bg-emerald-500/30 text-emerald-300'
                      : 'text-gray-300 hover:bg-emerald-500/20'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href="https://maps.google.com/maps?q=Soni+Computer,+Narkatiaganj,+West+Champaran,+Bihar+845455"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg font-medium transition-all duration-300"
              >
                <MapPin className="h-4 w-4" />
                <span>Get Location</span>
              </a>
              <a
                href="https://wa.me/919430688666"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded-lg font-medium transition-all duration-300 text-center"
              >
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}