"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="mt-12 border-t border-slate-700 py-6 bg-gradient-to-r from-orange-500 via-black to-blue-700"
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-white">
        <span className="mb-2 md:mb-0">
          © {new Date().getFullYear()} — Built with Strapi + Next.js
        </span>
        <div className="flex gap-4">
          <a
            href="/privacy"
            className="hover:text-orange-400 transition-colors duration-300"
          >
            Privacy
          </a>
          <a
            href="/terms"
            className="hover:text-blue-400 transition-colors duration-300"
          >
            Terms
          </a>
          <a
            href="/contact"
            className="hover:text-yellow-300 transition-colors duration-300"
          >
            Contact
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
