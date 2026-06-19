"use client";

import React from "react";
import AuthLayout from "@/components/AuthLayout";
import { Mail, Lock, GraduationCap, ArrowRight } from "lucide-react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const handleSSOLogin = async () => {
    // Kicks off the NextAuth Microsoft Entra ID authentication flow
    await signIn("microsoft-entra-id", { redirectTo: "/dashboard" });
  };

  return (
    <AuthLayout
      title="Sign In"
      subtitle="Welcome back to your university community."
    >
      <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            University Email
          </label>
          <div className="relative">
            <input
              type="email"
              required
              placeholder="student@university.edu"
              className="w-full pl-11 pr-4 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl focus:ring-2 focus:ring-blue-600 focus:bg-white focus:border-transparent outline-none transition-all text-sm placeholder-slate-400"
            />
            <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Password
            </label>
            <a
              href="#"
              className="text-xs text-blue-600 hover:text-blue-700 font-medium transition-colors"
            >
              Forgot Password?
            </a>
          </div>
          <div className="relative">
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full pl-11 pr-4 py-2.5 border border-slate-200 bg-slate-50/50 rounded-xl focus:ring-2 focus:ring-blue-600 focus:bg-white focus:border-transparent outline-none transition-all text-sm placeholder-slate-400"
            />
            <Lock className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium text-sm py-3 rounded-xl transition-colors flex justify-center items-center shadow-md shadow-blue-600/10"
        >
          Sign In <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center space-x-3">
        <span className="h-px flex-1 bg-slate-100" />
        <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
          OR
        </span>
        <span className="h-px flex-1 bg-slate-100" />
      </div>

      <button
        onClick={handleSSOLogin}
        type="button"
        className="mt-6 w-full flex items-center justify-center border border-slate-200 hover:bg-slate-50 active:bg-slate-100 text-slate-700 font-medium text-sm py-3 rounded-xl transition-all shadow-sm bg-white"
      >
        <GraduationCap className="mr-2 h-5 w-5 text-emerald-600" /> Sign in with
        University SSO
      </button>

      <footer className="mt-10 text-center text-sm text-slate-500">
        New here?{" "}
        <a
          href="/signup"
          className="text-blue-600 font-medium hover:underline transition-all"
        >
          Create a student account
        </a>
        <span className="text-xs text-slate-400 mt-3 block leading-normal">
          *Requires valid university email verification.
        </span>
      </footer>
    </AuthLayout>
  );
}
