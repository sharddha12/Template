"use client";

import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-black via-gray-900 to-black text-gray-300 pt-12 pb-6 mt-10">
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Logo + About */}
        <div>
          <h1 className="text-2xl font-bold text-yellow-400">MySite</h1>
          <p className="mt-4 text-sm">
            We provide modern web solutions with clean design and powerful features.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li className="hover:text-yellow-400">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:text-yellow-400">
              <Link href="/about">About</Link>
            </li>
            <li className="hover:text-yellow-400">
              <Link href="/services">Services</Link>
            </li>
            <li className="hover:text-yellow-400">
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Contact</h2>
          <p className="text-sm">Bharatpur, Chitwan</p>
          <p className="text-sm">Email: info@example.com</p>
          <p className="text-sm">Phone: +977-9800000000</p>
        </div>

        {/* Social Media */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Follow Us</h2>
          <div className="flex gap-4 text-xl">
  <FaFacebook className="hover:text-yellow-400 cursor-pointer" />
  <FaInstagram className="hover:text-yellow-400 cursor-pointer" />
  <FaTwitter className="hover:text-yellow-400 cursor-pointer" />
</div>        </div>

      </div>

      {/* Bottom */}
      <div className="text-center text-sm text-gray-500 mt-10 border-t border-gray-700 pt-4">
        © 2026 MySite. All rights reserved.
      </div>
    </footer>
  );
}