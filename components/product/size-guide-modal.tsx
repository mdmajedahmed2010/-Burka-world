/**
 * BURKA WORLD — Abaya Size Guide Modal
 * Abaya Length Sizing: 52", 54", 56", 58"
 */

"use client";

import { useState } from "react";
import { Ruler, X } from "lucide-react";

const sizeChart = [
  { size: "52", height: "4'11\" – 5'1\"", bust: "36 – 42", sleeve: "27", length: "52" },
  { size: "54", height: "5'2\" – 5'4\"", bust: "38 – 44", sleeve: "28", length: "54" },
  { size: "56", height: "5'5\" – 5'7\"", bust: "40 – 46", sleeve: "29", length: "56" },
  { size: "58", height: "5'8\" – 5'10\"", bust: "42 – 48", sleeve: "30", length: "58" },
];

export function SizeGuideModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground underline underline-offset-4 transition-colors cursor-pointer"
      >
        <Ruler className="h-3 w-3" />
        Abaya Size Guide
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal */}
          <div className="relative bg-background rounded-sm border border-border shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto animate-[fadeInUp_0.3s_ease-out] p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold font-heading text-[#0c0c0e]">BURKA WORLD Abaya Size Guide</h2>
                <p className="text-xs text-[#d4af37] font-semibold tracking-wider uppercase">আবায়া সাইজ চার্ট ও নির্দেশিকা</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close size guide"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              আবায়ার সাইজ মূলত লম্বা (Length) হিসেবে নির্ধারিত হয়। আপনার উচ্চতা অনুযায়ী সঠিক সাইজ নির্বাচন করুন:
            </p>

            {/* Size Table */}
            <div className="overflow-x-auto border border-border rounded-sm">
              <table className="w-full text-xs">
                <thead className="bg-[#fdfbf7]">
                  <tr className="border-b border-border text-left">
                    <th className="py-2.5 px-3 font-bold text-[#0c0c0e]">সাইজ (Length)</th>
                    <th className="py-2.5 px-3 font-semibold text-center text-[#0c0c0e]">প্রস্তাবিত উচ্চতা</th>
                    <th className="py-2.5 px-3 font-semibold text-center text-[#0c0c0e]">বডি / চেস্ট</th>
                    <th className="py-2.5 px-3 font-semibold text-center text-[#0c0c0e]">হাতা (Sleeve)</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((row) => (
                    <tr key={row.size} className="border-b border-border last:border-0 hover:bg-[#fcfbf9]">
                      <td className="py-3 px-3 font-bold text-[#0c0c0e]">{row.size}&quot;</td>
                      <td className="py-3 px-3 text-center text-muted-foreground font-medium">
                        {row.height}
                      </td>
                      <td className="py-3 px-3 text-center text-muted-foreground">
                        {row.bust}&quot; (Free Fit)
                      </td>
                      <td className="py-3 px-3 text-center text-muted-foreground">
                        {row.sleeve}&quot;
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 p-3 bg-[#fdfbf7] border border-[#d4af37]/30 rounded-sm space-y-1">
              <p className="text-xs font-semibold text-[#0c0c0e]">💡 সাইজ সংক্রান্ত টিপস:</p>
              <ul className="text-[11px] text-muted-foreground list-disc pl-4 space-y-0.5">
                <li>হিল জুতা পরার অভ্যাস থাকলে ১ সাইজ বেশি নিতে পারেন।</li>
                <li>সাইজ পরিবর্তনের প্রয়োজন হলে ডেলিভারির ৩ দিনের মধ্যে সহজেই এক্সচেঞ্জ করতে পারবেন।</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

