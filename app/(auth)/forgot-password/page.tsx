/**
 * Sew In Style — Forgot Password Page
 * SOP §২ — Frontend Plan PAGE 6
 *
 * Route: /forgot-password
 * Features: Email input → reset link (expires 1 hour)
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password — BURKA WORLD",
  description: "Reset your BURKA WORLD account password.",
};

export default function ForgotPasswordPage() {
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
          <h1 className="text-xl font-semibold text-[#0c0c0e]">Reset your password</h1>
          <p className="text-sm text-neutral-500">
            Enter your email and we&apos;ll send you a reset link
          </p>
        </div>

        {/* Form */}
        <ForgotPasswordForm />

        {/* Back to Login */}
        <p className="text-center text-sm text-muted-foreground">
          Remember your password?{" "}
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
