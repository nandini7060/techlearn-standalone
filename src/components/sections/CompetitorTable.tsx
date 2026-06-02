import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const rows = [
  { feature: "Live Masterclasses by Experts" },
  { feature: "1-on-1 Mentorship" },
  { feature: "Real-World Projects (Minor + Major)" },
  { feature: "Guaranteed Internship Opportunities" },
];

export function CompetitorTable() {
  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-4">
          <span className="inline-block px-4 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-semibold mb-4">
            Why Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111827] mb-4">
            Here's Why TechLearn Stands Out!
          </h2>
          <p className="text-[#4B5563] text-lg max-w-xl mx-auto">
            See how we compare against the rest of the market.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left border-collapse">
              <thead>
                <tr>
                  <th className="py-5 px-8 font-bold text-[#111827] text-base bg-gray-50 border-b border-gray-100 w-1/2">
                    Feature
                  </th>
                  <th className="py-5 px-8 font-bold text-center bg-red-50 border-b border-red-100 w-1/4">
                    <span className="flex flex-col items-center gap-1">
                      <span className="text-red-500 text-base">Others</span>
                      <span className="text-xs font-normal text-red-300">Typical platforms</span>
                    </span>
                  </th>
                  <th className="py-5 px-8 font-bold text-center bg-[#FF6B00]/5 border-b border-[#FF6B00]/10 w-1/4">
                    <span className="flex flex-col items-center gap-1">
                      <span className="text-[#FF6B00] text-base">TechLearn</span>
                      <span className="text-xs font-normal text-[#FF6B00]/50">What you get</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-gray-100 last:border-0 transition-colors hover:bg-gray-50/70 ${idx % 2 === 0 ? "bg-white" : "bg-gray-50/40"}`}
                  >
                    <td className="py-5 px-8 font-medium text-[#111827] text-sm md:text-base">
                      {row.feature}
                    </td>
                    <td className="py-5 px-8 text-center bg-red-50/30">
                      <div className="flex justify-center">
                        <span className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                          <X className="w-4 h-4 text-red-500 stroke-[2.5]" />
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-8 text-center bg-[#FF6B00]/5">
                      <div className="flex justify-center">
                        <span className="w-8 h-8 rounded-full bg-[#FF6B00]/15 flex items-center justify-center">
                          <Check className="w-4 h-4 text-[#FF6B00] stroke-[3]" />
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer CTA strip */}
          <div className="bg-gradient-to-r from-[#FF6B00]/5 to-orange-50 px-8 py-5 border-t border-[#FF6B00]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#4B5563]">
              Join <span className="font-bold text-[#111827]">2,000+ students</span> who chose TechLearn over the rest.
            </p>
            <button
              data-testid="btn-comparison-cta"
              className="px-6 py-2.5 bg-[#FF6B00] text-white text-sm font-bold rounded-xl hover:bg-[#FF6B00]/90 transition-all duration-300 shadow hover:shadow-md whitespace-nowrap"
            >
              Get Started Free →
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
