"use client";

import React from "react";
import { motion } from "framer-motion";
import { Store } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-slate-50 font-sans antialiased">
      {/* Left Panel: Animated Hero (Collapses cleanly on smaller screens) */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-16 overflow-hidden select-none"
      >
        {/* Branding */}
        <div className="relative z-10 flex items-center space-x-3 text-white">
          <div className="p-2.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg">
            <Store className="h-6 w-6 text-white" />
          </div>
          <span className="font-semibold text-xl tracking-tight">
            Community Store
          </span>
        </div>

        {/* High-quality background image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1000"
            alt="University Campus"
            className="w-full h-full object-cover transform scale-105 hover:scale-100 transition-transform duration-10000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
          <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply" />
        </div>

        {/* Text Content */}
        <div className="relative z-10 text-white max-w-lg">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-4"
          >
            Your campus <br />
            marketplace, verified.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-lg text-slate-200/90 leading-relaxed"
          >
            Join thousands of students buying, selling, and connecting safely
            within the university ecosystem.
          </motion.p>
        </div>
      </motion.div>

      {/* Right Panel: Content Form Area */}
      <div className="flex flex-1 flex-col justify-center bg-white px-6 py-12 sm:px-16 lg:px-24 xl:px-32 relative">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="w-full max-w-sm mx-auto"
        >
          <header className="mb-8">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">
              {title}
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">{subtitle}</p>
          </header>

          {children}
        </motion.div>
      </div>
    </div>
  );
}
