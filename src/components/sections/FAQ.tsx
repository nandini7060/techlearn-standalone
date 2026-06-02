import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const svgUnderline = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 10' preserveAspectRatio='none'><path d='M3 7 C 30 3, 70 2, 95 5 M 5 8 C 35 6, 65 5, 92 4' stroke='%23FF6B00' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>")`;

function Underline({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="font-bold text-[#111827]"
      style={{
        backgroundImage: svgUnderline,
        backgroundSize: "100% 8px",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "bottom left",
        paddingBottom: "3px",
        display: "inline",
      }}
    >
      {children}
    </span>
  );
}

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is the Special Marathons program?",
    a: (
      <>
        Special Marathons is our flagship <Underline>90 Days</Underline> intensive program designed
        to take you from a complete beginner to fully job-ready for just{" "}
        <Underline>₹999</Underline>. It includes live classes, real-world projects, 1-on-1
        mentorship, and dedicated career support to get you hired fast.
      </>
    ),
  },
  {
    q: "Do I need prior coding experience?",
    a: "Not at all. Our courses are built from the ground up, making them accessible to beginners while offering deep dives for advanced learners.",
  },
  {
    q: "Are the classes live or recorded?",
    a: "We offer a hybrid model. You get live interactive masterclasses with industry experts, plus access to all recordings for 6 months.",
  },
  {
    q: "Will I get placement support?",
    a: "Yes! We provide comprehensive placement support including resume building, mock interviews, and guaranteed interview opportunities with our 200+ hiring partners.",
  },
  {
    q: "Is there an EMI option?",
    a: "Yes, we offer flexible No-Cost EMI options on most of our premium programs to make learning accessible to everyone.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center mb-4">
          <span className="inline-block px-4 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-semibold mb-4">
            FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111827] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[#4B5563] text-lg">
            Everything you need to know before you start.
          </p>
        </div>

        <div className="mt-12 space-y-2">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${isOpen ? "border-[#FF6B00]/30 shadow-md shadow-[#FF6B00]/5" : "border-gray-200 hover:border-[#FF6B00]/20"}`}
              >
                <button
                  data-testid={`btn-faq-${idx}`}
                  className="w-full flex justify-between items-center py-5 px-6 text-left group focus:outline-none"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span className={`text-base md:text-lg font-semibold transition-colors ${isOpen ? "text-[#FF6B00]" : "text-[#111827] group-hover:text-[#FF6B00]"}`}>
                    {faq.q}
                  </span>
                  <span className={`ml-4 shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#FF6B00] text-white rotate-180" : "bg-gray-100 text-[#4B5563]"}`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-[#4B5563] px-6 pb-6 pt-1 leading-relaxed text-sm md:text-base">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
