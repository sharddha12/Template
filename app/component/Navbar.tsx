"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-black via-gray-900 to-black text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-yellow-400">
          MySite
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li className="hover:text-yellow-400 transition duration-300">
            <Link href="/">Home</Link>
          </li>
          <li className="hover:text-yellow-400 transition duration-300">
            <Link href="/about">About</Link>
          </li>
          <li className="hover:text-yellow-400 transition duration-300">
            <Link href="/services">Services</Link>
          </li>
          <li className="hover:text-yellow-400 transition duration-300">
            <Link href="/contact">Contact</Link>
          </li>
        </ul>

        {/* Button */}
        <button className="hidden md:block bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-500 transition">
          Login
        </button>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {open ? (
            <X size={28} onClick={() => setOpen(false)} />
          ) : (
            <Menu size={28} onClick={() => setOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black px-6 pb-4">
          <ul className="flex flex-col gap-4 text-lg">
            <li>
              <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            </li>
            <li>
              <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            </li>
            <li>
              <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
            </li>
            <li>
              <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
            </li>
          </ul>

          <button className="mt-4 w-full bg-yellow-400 text-black py-2 rounded-lg">
            Login
          </button>
        </div>
      )}
    </nav>
  );
}