import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const svgUnderline = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 10' preserveAspectRatio='none'><path d='M3 7 C 30 3, 70 2, 95 5 M 5 8 C 35 6, 65 5, 92 4' stroke='%23FF6B00' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>")`;

function Underline({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        backgroundImage: svgUnderline,
        backgroundSize: "100% 8px",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "bottom left",
        paddingBottom: "4px",
        display: "inline",
      }}
    >
      {children}
    </span>
  );
}

export function Programs() {
  return (
    <section className="py-24 bg-white" id="programs">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-semibold mb-4">
            Programs
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111827]">Our Programs</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 flex flex-col lg:flex-row"
        >
          {/* Left Half — orange stats block */}
          <div className="lg:w-5/12 bg-[#FF6B00] p-12 flex flex-col justify-center items-center text-center text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
            <div className="relative z-10 flex flex-col gap-8">
              <div>
                <div className="text-6xl font-extrabold mb-2">2K+</div>
                <div className="text-lg font-medium opacity-90">Enrolled Students</div>
              </div>
              <div className="w-16 h-px bg-white/30 mx-auto" />
              <div>
                <div className="text-6xl font-extrabold mb-2">1089</div>
                <div className="text-lg font-medium opacity-90">Hours of Learning</div>
              </div>
            </div>
          </div>

          {/* Right Half — details */}
          <div className="lg:w-7/12 p-10 md:p-12 flex flex-col justify-center bg-white">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <h3 className="text-3xl font-bold text-[#111827]">Special Marathons</h3>
              <span className="px-3 py-1 bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-bold rounded-full">
                ⭐ Flagship
              </span>
            </div>

            {/* Live Batch Tracker */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-sm font-semibold text-green-700">
                Live Batch starting in 3 days
              </span>
              <span className="text-sm text-red-500 font-bold">• Only 4 seats left</span>
            </div>

            <p className="text-lg text-[#4B5563] mb-8 leading-relaxed">
              Zero to Job-Ready in{" "}
              <strong className="text-[#111827]">
                <Underline>90 Days</Underline>
              </strong>{" "}
              at just{" "}
              <strong className="text-[#111827]">
                <Underline>₹999</Underline>
              </strong>
              . Affordable. Practical. Result-driven.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Live classes + projects",
                "Resume & interview prep",
                "1-on-1 Mentorship",
                "3-Month duration",
                "Up to 7 LPA Package",
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-[#111827] font-medium">
                  <div className="w-6 h-6 rounded-full bg-[#FF6B00]/10 flex items-center justify-center text-[#FF6B00] shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <Button
              data-testid="btn-explore-program"
              size="lg"
              className="w-full bg-[#FF6B00] text-white hover:bg-[#FF6B00]/90 text-lg h-14 transition-all duration-300"
            >
              Explore Program →
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
