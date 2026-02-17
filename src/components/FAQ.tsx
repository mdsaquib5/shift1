"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Who is this program for?",
    answer:
      "Our programs are designed for fresh graduates, working professionals looking for a career switch, and anyone passionate about DevOps, Cloud, or AI. No prior experience is required — we start from the fundamentals.",
  },
  {
    question: "What is the duration of the program?",
    answer:
      "The DevOps & Cloud program is 4 months and the AI program is 5 months. Both include live classes (weekday evenings & weekends), self-paced content, and project work. You also get lifetime access to recorded sessions.",
  },
  {
    question: "Do you provide placement assistance?",
    answer:
      "Yes! We provide comprehensive placement support including resume building, mock interviews, LinkedIn profile optimization, and direct referrals to our 100+ hiring partners. Our placement rate is 95% within 3 months of course completion.",
  },
  {
    question: "What are the prerequisites?",
    answer:
      "For the DevOps program, basic computer knowledge is sufficient. For the AI program, basic Python knowledge is helpful but not mandatory. We cover all foundational concepts in the first 2 weeks.",
  },
  {
    question: "Can I pay in installments?",
    answer:
      "Absolutely. We offer flexible EMI options starting from Rs 2,499/month for DevOps and Rs 4,999/month for AI. We also have early-bird discounts and referral bonuses. Contact our counselors for the best plan.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "We offer a 7-day money-back guarantee. If you're not satisfied with the program within the first week, we'll process a full refund — no questions asked.",
  },
  {
    question: "Will I get a certificate?",
    answer:
      "Yes. Upon successful completion of the program and all projects, you'll receive a verified certificate from Shifttotech Academy. We also help you prepare for industry certifications like AWS, CKA, and Terraform.",
  },
  {
    question: "What tools and platforms will I get access to?",
    answer:
      "You'll get access to our LMS platform, cloud lab sandboxes (AWS/Azure/GCP), GitHub organization, community Discord server, and all recorded sessions. Access is provided for the entire duration of the program plus 6 months after completion.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-20 sm:py-28 bg-gray-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <span className="text-xs font-medium text-primary-300 tracking-wide uppercase">
              FAQ
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg">
            Got questions? We&apos;ve got answers.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="group relative">
              <div
                className={`relative overflow-hidden rounded-xl border transition-all duration-500 ${
                  openIndex === idx
                    ? "border-white/[0.1] bg-white/[0.04]"
                    : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1] hover:bg-white/[0.03]"
                }`}
              >
                {/* Shine */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute inset-0 -left-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/[0.04] to-transparent w-full h-full" />
                </div>

                <button
                  onClick={() =>
                    setOpenIndex(openIndex === idx ? null : idx)
                  }
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className={`text-sm sm:text-base font-medium transition-colors duration-300 ${
                      openIndex === idx ? "text-white" : "text-gray-300"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 text-gray-500 transition-transform duration-300 ${
                      openIndex === idx ? "rotate-180 text-primary-400" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-out ${
                    openIndex === idx
                      ? "max-h-60 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
