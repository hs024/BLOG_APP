"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full fixed top-0 left-0 z-50 bg-gradient-to-r  from-black to-blue-500 shadow-lg"
    >
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Left - Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 text-white font-bold text-xl tracking-wide"
        >
          <span className="w-10 h-10 rounded-lg bg-gradient-to-tr from-blue-400 via-orange-400 to-white shadow-lg animate-pulse"></span>
          <span>HS🌐Blog</span>
        </Link>

        {/* Center - Tabs */}
        <div className="flex space-x-6 text-white font-medium">
          <Link
            href="/help"
            className="hover:text-orange-400 transition-colors duration-300"
          >
            Help
          </Link>
          <Link
            href="/about"
            className="hover:text-blue-400 transition-colors duration-300"
          >
            About
          </Link>
          <Link
            href="/upload"
            className="px-3  rounded-md bg-white bg-opacity-20 hover:bg-opacity-40 transition duration-300"
          >
            Upload
          </Link>
        </div>

        {/* Right - Icon / Quote */}
        <div className="flex items-center gap-2 text-white font-semibold">
          <Sparkles className="w-6 h-6 animate-spin-slow text-yellow-300" />
          <span className="italic tracking-wide">Inspire</span>
        </div>
      </div>
    </motion.nav>
  );
}
