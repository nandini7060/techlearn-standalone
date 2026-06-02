import { motion } from "framer-motion";

const svgUnderline = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 10' preserveAspectRatio='none'><path d='M3 7 C 30 3, 70 2, 95 5 M 5 8 C 35 6, 65 5, 92 4' stroke='%23FF6B00' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>")`;

export function TrustMetrics() {
  return (
    <section className="relative z-20 -mt-16 mb-20 px-4 md:px-6 container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#111827] rounded-2xl shadow-xl py-10 px-6 md:px-16 flex flex-col items-center justify-center text-center"
      >
        <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-4">
          Trusted by Thousands
        </p>
        <div className="flex flex-col items-center gap-1">
          <span
            className="text-5xl md:text-7xl font-extrabold text-[#FF6B00]"
            style={{
              backgroundImage: svgUnderline,
              backgroundSize: "100% 8px",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "bottom left",
              paddingBottom: "8px",
              display: "inline-block",
            }}
          >
            200+
          </span>
          <span className="text-2xl md:text-3xl font-bold text-white mt-2">
            Hiring Partners
          </span>
          <span className="text-white/50 text-base mt-1">
            across top companies placing our graduates
          </span>
        </div>
      </motion.div>
    </section>
  );
}
