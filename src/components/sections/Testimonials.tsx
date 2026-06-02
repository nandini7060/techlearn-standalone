import { motion } from "framer-motion";
import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Riya Sharma",
      role: "Software Engineer at Byju's — 22 LPA",
      quote: "TechLearn completely transformed my career. The live classes and real projects gave me the confidence to crack top interviews."
    },
    {
      name: "Arjun Mehta",
      role: "Data Analyst at Deloitte — 18 LPA",
      quote: "Udaan 90 is a steal at ₹999. I went from zero coding knowledge to job-ready in just 3 months."
    },
    {
      name: "Priya Nair",
      role: "Full Stack Dev at Startup — 14 LPA",
      quote: "The mentorship here is unparalleled. My mentor helped me navigate my entire job search and salary negotiation."
    }
  ];

  return (
    <section className="py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground">What Our Students Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-border flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground text-lg mb-8 italic flex-1">"{t.quote}"</p>
              <div>
                <h4 className="font-bold text-foreground text-lg">{t.name}</h4>
                <p className="text-sm text-primary font-medium">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
