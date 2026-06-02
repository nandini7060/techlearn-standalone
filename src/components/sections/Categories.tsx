import { motion } from "framer-motion";
import { Database, ShieldCheck, Cpu, Cloud, Code2, TerminalSquare } from "lucide-react";
import { Link } from "wouter";

const categories = [
  {
    icon: Database,
    title: "Data Science",
    description: "Master data analysis, visualization, and big data technologies.",
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description: "Learn to protect systems, networks, and data from digital attacks.",
    color: "text-emerald-600",
    bg: "bg-emerald-50"
  },
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    description: "Build intelligent systems and dive deep into neural networks.",
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description: "Design and manage scalable cloud infrastructure on AWS, Azure, GCP.",
    color: "text-sky-600",
    bg: "bg-sky-50"
  },
  {
    icon: Code2,
    title: "Web Development",
    description: "Create responsive, modern web applications from front to back.",
    color: "text-orange-600",
    bg: "bg-orange-50"
  },
  {
    icon: TerminalSquare,
    title: "Software Engineering",
    description: "Develop robust software solutions and master complex algorithms.",
    color: "text-indigo-600",
    bg: "bg-indigo-50"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

export function Categories() {
  return (
    <section className="py-20 bg-background" id="categories">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
            Popular Categories
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore top tech domains and find the right path for your career.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link href={`/category/${category.title.toLowerCase().replace(/ /g, '-')}`}>
                <div className="group h-full bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col items-start text-left">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${category.bg} ${category.color} group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
