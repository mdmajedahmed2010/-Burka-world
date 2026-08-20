import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Reset Password — BURKA WORLD",
  description: "Set a new password for your BURKA WORLD account.",
};

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#fdfbf7]">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="text-2xl font-black tracking-tight text-[#0c0c0e] font-heading">
              BURKA
            </span>
            <span className="text-2xl font-black tracking-tight text-[#dc2626] font-heading">
              WORLD
            </span>
          </Link>
          <h1 className="text-xl font-semibold text-[#0c0c0e]">Set a new password</h1>
          <p className="text-sm text-neutral-500">
            Choose a strong password for your account
          </p>
        </div>

        <Suspense fallback={<div className="text-center text-sm text-muted-foreground">Loading reset form...</div>}>
          <ResetPasswordForm />
        </Suspense>

        <p className="text-center text-sm text-muted-foreground">
          Remembered your password?{" "}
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
