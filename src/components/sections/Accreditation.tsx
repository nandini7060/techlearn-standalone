import { motion } from "framer-motion";
import { Award, Shield, CheckCircle } from "lucide-react";

export function Accreditation() {
  const badges = [
    { icon: Award, label: "MSME" },
    { icon: Shield, label: "DPIIT #StartupIndia" },
    { icon: CheckCircle, label: "ISO 9001:2015" }
  ];

  return (
    <section className="py-16 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">We are accredited by</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {badges.map((badge, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl shadow-sm p-6 flex flex-col items-center justify-center gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <badge.icon className="w-8 h-8" />
              </div>
              <span className="font-bold text-foreground text-lg">{badge.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
