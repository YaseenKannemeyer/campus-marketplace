"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Store, ShieldCheck, Zap, Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
  // Animation variants for unified staggered entry
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-900 font-sans antialiased selection:bg-blue-500/10 selection:text-blue-600">
      {/* Sleek Navigation Bar */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-7xl mx-auto flex items-center justify-between px-6 py-5 sticky top-0 z-50 backdrop-blur-md bg-slate-50/70 border-b border-slate-200/40"
      >
        <div className="flex items-center space-x-2.5">
          <div className="p-2 bg-blue-600 rounded-xl text-white shadow-md shadow-blue-600/20">
            <Store className="h-5 w-5" />
          </div>
          <span className="font-bold tracking-tight text-slate-900">
            Community Store
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <Link
            href="/login"
            className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors px-4 py-2 rounded-lg"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="text-sm font-medium bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-4 py-2 rounded-xl transition-all shadow-sm shadow-blue-600/10"
          >
            Get Started
          </Link>
        </div>
      </motion.nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-6 pt-16 pb-24 flex flex-col items-center">
        {/* Hero Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-3xl flex flex-col items-center mb-20"
        >
          {/* Decorative Tag */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center space-x-1.5 bg-blue-50 border border-blue-100 rounded-full px-3.5 py-1 text-xs font-semibold text-blue-700 mb-6 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Exclusively for Verified University Students</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] mb-6"
          >
            The trusted network to <br />
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              buy, sell, and connect.
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg text-slate-500 max-w-xl leading-relaxed mb-8"
          >
            Skip the shady meetups. Trade textbooks, tech, services, and housing
            safety with peer-to-peer verification built right in.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link
              href="/signup"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-6 text-sm font-medium text-white transition-all shadow-md shadow-slate-900/10"
            >
              Create Account <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="flex h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-sm"
            >
              Sign In with SSO
            </Link>
          </motion.div>
        </motion.div>

        {/* Subtle Bento Grid Feature Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >
          {/* Card 1: Single Sign-On */}
          <div className="bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 border border-blue-100">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Microsoft SSO Protected
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Instant authorization linked securely to your official
                university directory profile. No setup friction.
              </p>
            </div>
          </div>

          {/* Card 2: Campus Centric */}
          <div className="bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-6 border border-emerald-100">
                <Store className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Campus-Only Directory
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Browse listings uploaded specifically by peers inside your own
                institution to ensure local, safe handovers.
              </p>
            </div>
          </div>

          {/* Card 3: Instant Match */}
          <div className="bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6 border border-indigo-100">
                <Zap className="h-5 w-5" />
              </div>
              <h3 className="font-bold text-lg text-slate-900 mb-2">
                Seamless Velocity
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                A decoupled architecture crafted with Next.js ensures
                lightning-quick interactions, searches, and uploads.
              </p>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
