/**
 * BURKA WORLD — Terms & Conditions
 * Finlay Square, Chittagong, Bangladesh | Exclusive Dubai Abayas & Modest Luxury
 */

import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions — BURKA WORLD | Finlay Square, Chittagong",
  description:
    "BURKA WORLD (বোরকা ওয়ার্ল্ড)-এর Terms & Conditions। Order Process, Delivery Policy, Cash on Delivery, 3-Day Exchange Policy সম্পর্কে বিস্তারিত জানুন।",
};

const sections = [
  {
    id: "01",
    title: "আমাদের পরিচয় ও ব্যবসায়িক বিবরণ",
    content: `BURKA WORLD (বোরকা ওয়ার্ল্ড) চট্টগ্রামের ফিনলে স্কয়ার শপিং মলে অবস্থিত একটি প্রিমিয়াম দুবাই আবায়া ও বোরকা ব্র্যান্ড।

আমরা সরাসরি দুবাই থেকে আমদানিকৃত ১০০% আসল চেরি ফেব্রিক্স, শিমার সিল্ক, কারচুপি ও জড়ি কাজের আবায়া এবং মডেস্ট কালেকশন সরবরাহ করি।`,
  },
  {
    id: "02",
    title: "Order Process ও ডেলিভারি তথ্য",
    content: `Order করতে আমাদের Facebook Page-এ (Amanullah199) Inbox করুন অথবা সরাসরি ওয়েবসাইটে অর্ডার করুন। অর্ডার করার সময় নিম্নের তথ্য নিশ্চিত করুন:
• আপনার পূর্ণ নাম
• সক্রিয় ফোন নম্বর
• সম্পূর্ণ ডেলিভারি ঠিকানা (জেলা, থানা ও এলাকা সহ)
• পছন্দের আবায়ার নাম ও সাইজ (Length 52, 54, 56, 58)

আমরা সারাদেশে Cash on Delivery (COD)-তে পণ্য পাঠাই। গ্রাহক ডেলিভারি ম্যানের সামনে পণ্য দেখে নেওয়ার সুযোগ পান।`,
  },
  {
    id: "03",
    title: "Delivery Policy ও চার্জ",
    content: `ডেলিভারি চার্জ:
• চট্টগ্রাম সিটির ভিতরে: ৳80
• চট্টগ্রাম সিটির বাইরে সারাদেশে: ৳150

ডেলিভারি সময়:
• চট্টগ্রাম সিটির ভিতরে: ২৪–৪৮ ঘণ্টা (১-২ কার্যদিবস)
• চট্টগ্রাম সিটির বাইরে সারাদেশে: ২–৩ কার্যদিবস

Cash on Delivery সুবিধায় পণ্য হাতে পাওয়ার পর মূল্য পরিশোধ করুন।`,
  },
  {
    id: "04",
    title: "3-Day Easy Exchange Policy",
    content: `আমরা ৩ দিনের সহজ সাইজ ও ডিফেক্ট এক্সচেঞ্জ সুবিধা প্রদান করি।

আবায়া হাতে পাওয়ার পর কোনো সাইজ সমস্যা (Length 52-58) বা ত্রুটি থাকলে ৩ দিনের মধ্যে আমাদের ফেসবুক ইনবক্সে জানান। পণ্যটি আসল, ট্যাগযুক্ত ও অব্যবহৃত অবস্থায় থাকতে হবে।`,
    highlight: false,
  },
  {
    id: "05",
    title: "পণ্যের গুণমান ও অরিজিনালিটি গ্যারান্টি",
    content: `BURKA WORLD-এর প্রতিটি আবায়া:
• ১০০% আমদানি করা আসল দুবাই চেরি ফেব্রিক্সের নিশ্চয়তা
• প্রিমিয়াম সিল্ক শিমার ও সুনিপুণ মুক্তা-জড়ির কারচুপি ফিনিশিং
• ফিনলে স্কয়ার শোরুমে এসে ট্রায়াল ও যাচাই করে কেনার সুযোগ`,
  },
  {
    id: "06",
    title: "Privacy ও তথ্যের নিরাপত্তা",
    content: `আপনার ব্যক্তিগত তথ্য (নাম, ফোন, ঠিকানা) শুধুমাত্র Order Process ও Delivery-র জন্য ব্যবহার করা হয়। আমরা কোনো তৃতীয় পক্ষের সাথে আপনার তথ্য শেয়ার করি না।`,
  },
  {
    id: "07",
    title: "যোগাযোগ ও শোরুম",
    content: `যেকোনো প্রশ্ন বা অর্ডারের জন্য:

Facebook Page: ${BUSINESS.FACEBOOK}
ফোন/হোয়াটসঅ্যাপ: ${BUSINESS.PHONE}
ইমেইল: ${BUSINESS.EMAIL}
শোরুমের ঠিকানা: ${BUSINESS.ADDRESS}`,
  },
];

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#fdfbf7]">
      {/* Page Header */}
      <section className="bg-[#0c0c0e] py-16 md:py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#d4af37] translate-x-1/2 -translate-y-1/2" />
        </div>
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <span className="inline-block px-4 py-1.5 border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-[10px] uppercase tracking-[0.28em] font-bold rounded-full">
            আমাদের শর্তাবলী
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight font-heading">
            Terms & Conditions
          </h1>
          <p className="text-neutral-300 text-sm leading-relaxed">
            BURKA WORLD (বোরকা ওয়ার্ল্ড)-এ কেনাকাটা করার পূর্বে আমাদের শর্তাবলী জেনে নিন।
          </p>
          <p className="text-[#d4af37] text-xs font-semibold">সর্বশেষ আপডেট: ২০২৬</p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-3xl mx-auto space-y-8">
          {sections.map((section) => (
            <div
              key={section.id}
              id={`section-${section.id}`}
              className="rounded-sm p-6 md:p-8 bg-white border border-[#e8e2d5] border-l-4 border-l-[#0c0c0e]"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] font-mono text-[#d4af37] font-bold bg-[#0c0c0e] px-2 py-0.5 rounded">
                  {section.id}
                </span>
                <h2 className="text-base md:text-lg font-bold text-[#0c0c0e]">
                  {section.title}
                </h2>
              </div>
              <div className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {section.content}
              </div>
            </div>
          ))}

          {/* Acceptance Notice */}
          <div className="text-center pt-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0c0c0e]/5 border border-[#d4af37]/25">
              <span className="text-[#d4af37] text-sm">✦</span>
              <p className="text-xs text-[#0c0c0e] font-semibold">
                BURKA WORLD-এ Order করে আপনি এই Terms & Conditions-এ সম্মত হচ্ছেন
              </p>
              <span className="text-[#d4af37] text-sm">✦</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/refund-policy"
                className="text-sm text-[#0c0c0e] hover:underline font-semibold"
              >
                Refund & Exchange Policy →
              </Link>
              <span className="text-[#d4af37] hidden sm:inline">|</span>
              <Link
                href="/contact"
                className="text-sm text-[#0c0c0e] hover:underline font-semibold"
              >
                Contact Us →
              </Link>
              <span className="text-[#d4af37] hidden sm:inline">|</span>
              <Link
                href="/privacy-policy"
                className="text-sm text-[#0c0c0e] hover:underline font-semibold"
              >
                Privacy Policy →
              </Link>
            </div>

            <div className="pt-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center h-12 px-10 bg-[#0c0c0e] text-[#d4af37] text-xs font-bold uppercase tracking-[0.15em] rounded-sm hover:bg-black transition-all shadow-sm"
              >
                কালেকশন ব্রাউজ করুন
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

