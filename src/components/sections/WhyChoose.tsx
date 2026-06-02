import { motion } from "framer-motion";
import { Laptop, Users, Award, Briefcase, Infinity, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: Laptop,
    title: "Project-Based Learning",
    description: "Build real-world applications that you can add to your portfolio immediately."
  },
  {
    icon: Users,
    title: "Industry Experts",
    description: "Learn directly from senior engineers and professionals at top tech companies."
  },
  {
    icon: Award,
    title: "Certifications",
    description: "Earn recognizable certificates to prove your skills to potential employers."
  },
  {
    icon: Briefcase,
    title: "Career Support",
    description: "Resume reviews, interview prep, and direct connections to hiring partners."
  },
  {
    icon: Infinity,
    title: "Lifetime Access",
    description: "Pay once and get lifetime access to course content and future updates."
  },
  {
    icon: HeartHandshake,
    title: "Community Support",
    description: "Join thousands of learners in our active discord community for help and networking."
  }
];

export function WhyChoose() {
  return (
    <section className="py-24 bg-slate-50 border-t border-border" id="about">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Why Choose TechLearn?
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just teach code. We prepare you for a successful career in the tech industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              key={index}
              className="flex gap-5 items-start p-2"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
