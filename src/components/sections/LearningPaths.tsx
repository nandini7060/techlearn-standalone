import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Briefcase, Clock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const paths = [
  {
    title: "Data Scientist",
    duration: "6–9 Months",
    skills: ["Python", "SQL", "Machine Learning", "Data Vis"],
    color: "from-blue-500 to-cyan-500",
    icon: "📊"
  },
  {
    title: "Cybersecurity Analyst",
    duration: "6–8 Months",
    skills: ["Network Security", "Ethical Hacking", "SIEM", "Linux"],
    color: "from-emerald-500 to-teal-500",
    icon: "🛡️"
  },
  {
    title: "AI Engineer",
    duration: "8–12 Months",
    skills: ["Deep Learning", "NLP", "TensorFlow", "PyTorch"],
    color: "from-purple-500 to-fuchsia-500",
    icon: "🧠"
  },
  {
    title: "Full Stack Developer",
    duration: "6–9 Months",
    skills: ["React", "Node.js", "TypeScript", "Databases"],
    color: "from-orange-500 to-amber-500",
    icon: "💻"
  },
  {
    title: "Cloud Engineer",
    duration: "4–6 Months",
    skills: ["AWS/Azure", "Docker", "Kubernetes", "CI/CD"],
    color: "from-sky-500 to-blue-500",
    icon: "☁️"
  }
];

export function LearningPaths() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth + 40 : scrollLeft + clientWidth - 40;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-20 bg-muted/30 border-y border-border" id="paths">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
              Learning Paths (Career Tracks)
            </h2>
            <p className="text-lg text-muted-foreground">
              Structured curriculums designed to take you from beginner to job-ready professional.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button 
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted hover:border-primary transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center text-foreground hover:bg-muted hover:border-primary transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <div 
            ref={scrollRef}
            className="flex overflow-x-auto gap-6 pb-8 pt-4 -mx-4 px-4 md:-mx-6 md:px-6 snap-x snap-mandatory hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {paths.map((path, index) => (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                key={index}
                className="min-w-[300px] w-[85vw] max-w-[340px] shrink-0 snap-start bg-card rounded-2xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className={`h-2 w-full bg-gradient-to-r ${path.color}`} />
                <div className="p-6 flex flex-col flex-1">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl mb-4">
                    {path.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-card-foreground mb-3">{path.title}</h3>
                  
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted text-xs font-semibold text-muted-foreground w-fit mb-5">
                    <Clock className="w-3.5 h-3.5" />
                    {path.duration}
                  </div>

                  <div className="space-y-2 mb-8 flex-1">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Skills Covered</p>
                    {path.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-card-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        {skill}
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" className="w-full justify-between group mt-auto hover:border-primary hover:text-primary transition-colors">
                    View Path
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
