"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig, navLinks } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-primary-dark border-t border-white/5">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-playfair font-bold text-white">
                Good<span className="text-accent-orange">Spoon</span>
              </span>
            </Link>
            <p className="text-white/50 font-poppins text-sm leading-relaxed mb-4">
              {siteConfig.tagline}. Experience premium multicuisine dining in the heart of Ranchi.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-orange/20 transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-[18px] h-[18px] text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-orange/20 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-[18px] h-[18px] text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-orange/20 transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-[18px] h-[18px] text-white/70" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-playfair font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-accent-orange transition-colors font-poppins text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.reservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/50 hover:text-accent-orange transition-colors font-poppins text-sm"
                >
                  Reserve Table
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-playfair font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-accent-orange mt-1 flex-shrink-0" />
                <span className="text-white/50 font-poppins text-sm">{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent-orange flex-shrink-0" />
                <a href={`tel:${siteConfig.phone}`} className="text-white/50 hover:text-accent-orange transition-colors font-poppins text-sm">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent-orange flex-shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="text-white/50 hover:text-accent-orange transition-colors font-poppins text-sm">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-white font-playfair font-semibold text-lg mb-4">Opening Hours</h4>
            <div className="flex items-start gap-3">
              <Clock size={16} className="text-accent-orange mt-1 flex-shrink-0" />
              <div>
                <p className="text-white/50 font-poppins text-sm">{siteConfig.hours.days}</p>
                <p className="text-accent-golden font-poppins text-sm font-medium mt-1">
                  {siteConfig.hours.time}
                </p>
              </div>
            </div>
            <div className="mt-6">
              <a
                href={siteConfig.reservation}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2.5 bg-accent-orange hover:bg-accent-orange/90 text-white rounded-full text-sm font-semibold transition-all duration-300"
              >
                Book a Table
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/5 py-6">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 font-poppins text-sm">
            © {new Date().getFullYear()} Good Spoon. All rights reserved.
          </p>
          <p className="text-white/40 font-poppins text-sm">
            Fine Dining &bull; Great Music &bull; Multicuisine Delights
          </p>
        </div>
      </div>
    </footer>
  );
}
