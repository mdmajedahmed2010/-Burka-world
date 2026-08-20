/**
 * BURKA WORLD — Refund & Exchange Policy
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Luxury
 */

import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Truck, Eye, Phone, AlertTriangle, CheckCircle2 } from "lucide-react";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Refund & Exchange Policy — BURKA WORLD | Finlay Square, Chittagong",
  description:
    "BURKA WORLD (বোরকা ওয়ার্ল্ড)-এর Refund ও 3-Day Exchange Policy। Delivery-র সময় আনবক্সিং করে দেখে নিন। 100% অরিজিনাল দুবাই চেরি ফেব্রিক্সের নিশ্চয়তা।",
};

const policyPoints = [
  {
    icon: Eye,
    title: "Delivery-তে পণ্য দেখে নিন (Unboxing Check)",
    body: "প্রতিটি Order delivery-র সময় Delivery Agent-এর সামনে খুলে চেক করে নিন। পণ্য নিশ্চিত হয়ে বুঝে নেওয়ার শতভাগ সুবিধা রয়েছে।",
    type: "info",
  },
  {
    icon: ShieldCheck,
    title: "৩ দিনের সহজ সাইজ ও ডিফেক্ট এক্সচেঞ্জ",
    body: "আবায়ার সাইজ (Length 52, 54, 56, 58) পরিবর্তন বা কোনো ত্রুটি থাকলে ডেলিভারির ৩ দিনের মধ্যে আমাদের ফেসবুক ইনবক্সে জানান। পণ্যটি আসল ও অব্যবহৃত অবস্থায় থাকতে হবে।",
    type: "success",
  },
  {
    icon: AlertTriangle,
    title: "ব্যবহারের পর এক্সচেঞ্জ প্রযোজ্য নয়",
    body: "আবায়া ব্যবহার করার পর, ওয়াশ করার পর বা অল্টার/কাটছাঁট করার পর এক্সচেঞ্জ বা রিফান্ড গ্রহণযোগ্য নয়।",
    type: "warning",
  },
  {
    icon: Truck,
    title: "Delivery Charge",
    body: "চট্টগ্রামের ভিতরে: ৳80 | চট্টগ্রামের বাইরে সারাদেশে: ৳150। Cash on Delivery সুবিধা উপলব্ধ — পণ্য হাতে পেয়ে মূল্য পরিশোধ করুন।",
    type: "info",
  },
  {
    icon: CheckCircle2,
    title: "100% Original Dubai Cherry & Shimmer Fabric",
    body: "BURKA WORLD-এর প্রতিটি পণ্য ১০০% প্রিমিয়াম আমদানি করা দুবাই চেরি ফেব্রিক্স ও শিমার সিল্কের গুণগত মান নিশ্চিত করে প্রস্তুতকৃত।",
    type: "success",
  },
];

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-[#fdfbf7]">
      {/* Page Header */}
      <section className="bg-[#0c0c0e] py-16 md:py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-64 h-64 rounded-full bg-[#d4af37] -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-[#d4af37] translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="inline-block px-4 py-1.5 border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-[10px] uppercase tracking-[0.28em] font-bold rounded-full">
            আমাদের নীতিমালা
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-heading">
            Refund & Exchange Policy
          </h1>
          <p className="text-neutral-300 text-sm leading-relaxed">
            BURKA WORLD (বোরকা ওয়ার্ল্ড)-এ অর্ডার করার পূর্বে আমাদের ৩ দিনের সহজ এক্সচেঞ্জ ও রিফান্ড নীতিমালা সম্পর্কে জেনে নিন।
          </p>
        </div>
      </section>

      {/* Main Alert */}
      <section className="bg-[#0c0c0e] py-5 px-6 border-t border-[#d4af37]/30">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 justify-center flex-wrap text-center">
            <CheckCircle2 className="h-5 w-5 text-[#d4af37] shrink-0" />
            <p className="text-white text-sm font-bold tracking-wide">
              100% Original Dubai Fabric & 3-Day Easy Size Exchange Guarantee
            </p>
            <CheckCircle2 className="h-5 w-5 text-[#d4af37] shrink-0" />
          </div>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Policy Cards */}
          <div className="space-y-5 mb-16">
            {policyPoints.map((point, idx) => (
              <div
                key={point.title}
                className={`flex items-start gap-5 p-6 rounded-sm border ${
                  point.type === "warning"
                    ? "bg-amber-50 border-amber-200 border-l-4 border-l-amber-500"
                    : point.type === "success"
                    ? "bg-emerald-50 border-emerald-100 border-l-4 border-l-emerald-500"
                    : "bg-white border-[#e8e2d5] border-l-4 border-l-[#0c0c0e]"
                }`}
              >
                <div
                  className={`flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center ${
                    point.type === "warning"
                      ? "bg-amber-100 text-amber-700"
                      : point.type === "success"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-[#f7f5ee] text-[#0c0c0e]"
                  }`}
                >
                  <point.icon className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground/50 font-mono">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2
                      className={`text-sm font-bold uppercase tracking-wide ${
                        point.type === "warning"
                          ? "text-amber-800"
                          : point.type === "success"
                          ? "text-emerald-800"
                          : "text-[#0c0c0e]"
                      }`}
                    >
                      {point.title}
                    </h2>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{point.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="bg-[#f7f4ed] rounded-sm p-8 border border-[#d4af37]/20 mb-10">
            <h2 className="text-xl font-bold text-[#0c0c0e] mb-6 flex items-center gap-2">
              <span className="text-[#d4af37]">✦</span>
              সাধারণ প্রশ্নোত্তর (FAQ)
            </h2>
            <div className="space-y-5">
              {[
                {
                  q: "আবায়ার লম্বা (Length) ঠিক না হলে কি সাইজ এক্সচেঞ্জ করা যাবে?",
                  a: "হ্যাঁ! আবায়া রিসিভ করার ৩ দিনের মধ্যে অব্যবহৃত অবস্থায় আমাদের ইনবক্স করলে সহজেই সাইজ (৫২, ৫৪, ৫৬, ৫৮) পরিবর্তন করে নিতে পারবেন।",
                },
                {
                  q: "ডেলিভারিতে পণ্যে কোনো সমস্যা থাকলে কী করব?",
                  a: "ডেলিভারি ম্যানের সামনে প্যাকেট খুলে চেক করুন। কোনো সমস্যা থাকলে ডেলিভারি ম্যানের সামনেই আমাদের ফোন (+880 1835-202156) বা ইনবক্সে জানান।",
                },
                {
                  q: "Cash on Delivery কি সারাদেশে প্রযোজ্য?",
                  a: "হ্যাঁ! চট্টগ্রাম সিটি এবং দেশের যেকোনো প্রান্তে ক্যাশ অন ডেলিভারি (COD) সুবিধা রয়েছে।",
                },
                {
                  q: "আমার অর্ডার কত দিনে ডেলিভারি পাব?",
                  a: "চট্টগ্রাম সিটির ভিতরে ২৪-৪৮ ঘণ্টার মধ্যে এবং সারাদেশের অন্যান্য জেলায় ২-৩ কার্যদিবসের মধ্যে ডেলিভারি সম্পন্ন হয়।",
                },
              ].map((faq) => (
                <div key={faq.q} className="border-b border-[#d4af37]/15 pb-5 last:border-0 last:pb-0">
                  <p className="text-sm font-semibold text-[#0c0c0e] mb-1.5">প্রশ্ন: {faq.q}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">উত্তর: {faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact for Help */}
          <div className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              নীতিমালা সম্পর্কে আরো বিস্তারিত জানতে বা সরাসরি সহায়তা পেতে:
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={BUSINESS.FACEBOOK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center h-12 px-8 bg-[#1877F2] hover:bg-[#166fe5] text-white text-sm font-bold rounded-sm transition-all shadow-sm tracking-wide"
              >
                Facebook Inbox করুন (Amanullah199)
              </a>
              <a
                href={`tel:${BUSINESS.PHONE}`}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 border-2 border-[#0c0c0e]/30 text-[#0c0c0e] text-sm font-semibold rounded-sm hover:bg-[#0c0c0e]/5 hover:border-[#0c0c0e] transition-all tracking-wide"
              >
                <Phone className="h-4 w-4" />
                {BUSINESS.PHONE}
              </a>
            </div>
            <div className="pt-4">
              <Link
                href="/contact"
                className="text-xs text-[#0c0c0e] hover:underline font-bold"
              >
                Contact Us পেজে যান →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

