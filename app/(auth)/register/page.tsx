/**
 * Sew In Style — Register Page
 * SOP §২ — Frontend Plan PAGE 6
 *
 * Route: /register
 * Features: Name, Email, Phone, Password, Confirm Password — Zod validated
 */

import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { RegisterForm } from "@/components/auth/register-form";
import { Loader2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Create Account — BURKA WORLD",
  description: "Create your BURKA WORLD account for a better shopping experience.",
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#fdfbf7]">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-[#0c0c0e] font-heading">
              BURKA
            </span>
            <span className="text-2xl font-black tracking-tight text-[#dc2626] font-heading">
              WORLD
            </span>
          </Link>
          <h1 className="text-xl font-semibold text-[#0c0c0e]">Create your account</h1>
          <p className="text-sm text-neutral-500">
            Join BURKA WORLD VIP for exclusive abaya drops and easy tracking
          </p>
        </div>

        {/* Register Form */}
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          }
        >
          <RegisterForm />
        </Suspense>

        {/* Login Link */}
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-foreground hover:underline underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
