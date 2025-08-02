import Link from 'next/link';
import { Monitor, Phone, Mail, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white/5 backdrop-blur-md border-t border-emerald-500/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                <Monitor className="h-6 w-6 text-emerald-400" />
              </div>
              <span className="text-xl font-bold text-white">Soni Computers</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your trusted technology partner for quality computers, repairs, and IT services. 
              Serving customers with excellence and expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <div className="space-y-2">
              {[
                { href: '/', label: 'Home' },
                { href: '/sales', label: 'Sales' },
                { href: '/services', label: 'Services' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-gray-300 hover:text-emerald-400 transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-emerald-400" />
                <span className="text-gray-300 text-sm">+91 94306 88666</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-emerald-400" />
                <span className="text-gray-300 text-sm">info@sonicomputers.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-emerald-400 mt-0.5" />
                <span className="text-gray-300 text-sm">
                  Near- Mukhtarkhana, M.G. Road<br />
                  Narkatiaganj, West Champaran, Bihar - 845455
                </span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Follow Us</h3>
            <div className="flex space-x-4">
              {[
                { icon: Facebook, href: 'https://www.facebook.com/profile.php?id=61575389677279', label: 'Facebook' },
                { icon: Instagram, href: 'https://www.instagram.com/sonicomputersnke?igsh=YTQ2dGY4d3dkMTN0', label: 'Instagram' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-emerald-500/20 rounded-lg hover:bg-emerald-500/30 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5 text-emerald-400" />
                </a>
              ))}
            </div>
            <div className="pt-4">
              <a
                href="https://wa.me/919430688666"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 text-sm"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-emerald-500/20 mt-8 pt-8 text-center">
          <p className="text-gray-300 text-sm">
            © 2024 Soni Computers. All rights reserved. | Designed with excellence for your technology needs.
          </p>
        </div>
      </div>
    </footer>
  );
}