import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export function FounderNote() {
  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center gap-12 bg-white rounded-3xl p-10 shadow-lg border border-border"
        >
          <div className="w-full md:w-1/3 flex flex-col items-center text-center shrink-0">
            <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-xl border-4 border-primary/20">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80"
                alt="Founder"
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-xl font-bold text-foreground">Rahul Sharma</h3>
            <p className="text-primary font-semibold">Founder & CEO, TechLearn</p>
            <div className="flex gap-1 mt-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className="text-primary text-sm">★</span>
              ))}
            </div>
          </div>

          <div className="w-full md:w-2/3 relative">
            <Quote className="absolute -top-6 -left-4 w-16 h-16 text-primary/15 rotate-180" />
            <blockquote className="text-xl md:text-2xl text-foreground font-medium leading-relaxed relative z-10 italic pl-4 border-l-4 border-primary">
              "Education has sadly become a luxury in our country. We started TechLearn with one mission — to make world-class tech education accessible and affordable to every aspiring professional, regardless of their background or budget. We believe talent is everywhere; opportunity should be too."
            </blockquote>
            <div className="mt-6 pl-4">
              <p className="text-muted-foreground text-sm">
                With over a decade of experience building tech products and mentoring thousands of students, Rahul founded TechLearn to bridge the gap between education and employment in India's booming tech sector.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
