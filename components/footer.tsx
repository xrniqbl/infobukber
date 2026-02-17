import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'Tentang Kami', href: '#' },
      { label: 'Karir', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Press', href: '#' },
    ],
    support: [
      { label: 'Pusat Bantuan', href: '#' },
      { label: 'Kontak Kami', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Syarat & Ketentuan', href: '#' },
    ],
    legal: [
      { label: 'Kebijakan Privasi', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'Youtube' },
  ];

  return (
    <footer className="relative mt-auto">
      {/* Main Footer */}
      <div className="bg-[#e8ecf4] pt-16 pb-8 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">IB</span>
                </div>
                <div>
                  <h2 className="text-xl font-black gradient-text">InfoBukber</h2>
                  <p className="text-xs text-gray-500">2026 Edition</p>
                </div>
              </div>
              <p className="text-gray-500 text-sm mb-6">
                Platform terpercaya untuk menemukan lokasi buka bersama terbaik di seluruh Indonesia.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl neu-out flex items-center justify-center text-gray-500 hover:text-blue-500 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                Perusahaan
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <Link 
                      href={link.href}
                      className="text-gray-600 hover:text-blue-500 transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Links */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                Dukungan
              </h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <Link 
                      href={link.href}
                      className="text-gray-600 hover:text-blue-500 transition-colors flex items-center gap-2 group"
                    >
                      <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                Hubungi Kami
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl neu-in flex items-center justify-center text-blue-500 shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Jakarta Selatan,</p>
                    <p className="text-sm text-gray-600">Indonesia 12345</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl neu-in flex items-center justify-center text-blue-500 shrink-0">
                    <Mail size={18} />
                  </div>
                  <a href="mailto:hello@infobukber.com" className="text-sm text-gray-600 hover:text-blue-500 transition-colors">
                    hello@infobukber.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl neu-in flex items-center justify-center text-blue-500 shrink-0">
                    <Phone size={18} />
                  </div>
                  <a href="tel:+6281234567890" className="text-sm text-gray-600 hover:text-blue-500 transition-colors">
                    +62 812 3456 7890
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8" />

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              © {currentYear} <span className="font-semibold text-gray-700">InfoBukber</span>. 
              All rights reserved. Made with ❤️ for Gen Z.
            </p>
            
            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              {footerLinks.legal.map((link, index) => (
                <Link 
                  key={index}
                  href={link.href}
                  className="text-sm text-gray-500 hover:text-blue-500 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
    </footer>
  );
}