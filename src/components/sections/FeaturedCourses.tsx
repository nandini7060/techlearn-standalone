import { motion, AnimatePresence } from "framer-motion";
import { Star, Bookmark, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const courses = [
  {
    title: "Data Science",
    instructor: "Dr. Priya Kapoor",
    desc: "Master data analysis, visualization, and big data technologies.",
    rating: "4.8", reviews: "2.1K", duration: "24 hrs", price: "₹999",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    color: "from-blue-500 to-cyan-400",
    curriculum: [
      { week: "Week 1–2", title: "Python & Statistics Foundations", desc: "NumPy, Pandas, probability, descriptive stats." },
      { week: "Week 3–4", title: "Data Wrangling & EDA", desc: "Cleaning messy datasets, visual exploration with Matplotlib & Seaborn." },
      { week: "Week 5–6", title: "Machine Learning Core", desc: "Regression, classification, clustering with scikit-learn." },
      { week: "Week 7–8", title: "Advanced ML & Big Data", desc: "Ensemble methods, Spark basics, feature engineering." },
      { week: "Week 9", title: "Capstone Project Deployment", desc: "End-to-end ML pipeline deployed on cloud with a live dashboard." },
    ],
  },
  {
    title: "Cybersecurity",
    instructor: "Rajan Mehta",
    desc: "Learn to protect systems, networks, and data from digital attacks.",
    rating: "4.9", reviews: "1.8K", duration: "20 hrs", price: "₹999",
    image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=600&q=80",
    color: "from-red-500 to-orange-400",
    curriculum: [
      { week: "Week 1–2", title: "Networking & OS Fundamentals", desc: "TCP/IP, Linux CLI, firewalls, and attack surfaces." },
      { week: "Week 3–4", title: "Ethical Hacking Basics", desc: "Reconnaissance, scanning, enumeration with Nmap & Metasploit." },
      { week: "Week 5–6", title: "Web & Application Security", desc: "OWASP Top 10, SQL injection, XSS, CSRF defenses." },
      { week: "Week 7–8", title: "Incident Response & Forensics", desc: "Log analysis, SIEM tools, incident containment playbooks." },
      { week: "Week 9", title: "CTF Capstone & Certification Prep", desc: "Live Capture the Flag challenge and CEH exam guidance." },
    ],
  },
  {
    title: "AI & Machine Learning",
    instructor: "Dr. Aryan Gupta",
    desc: "Build intelligent systems and dive deep into neural networks.",
    rating: "5.0", reviews: "3.2K", duration: "30 hrs", price: "₹999",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
    color: "from-violet-500 to-purple-400",
    curriculum: [
      { week: "Week 1–2", title: "ML Foundations & Math", desc: "Linear algebra, calculus refresh, gradient descent intuition." },
      { week: "Week 3–4", title: "Deep Learning with PyTorch", desc: "CNNs, RNNs, batch norm, dropout, transfer learning." },
      { week: "Week 5–6", title: "NLP & Transformers", desc: "Tokenisation, attention mechanism, fine-tuning BERT/GPT." },
      { week: "Week 7–8", title: "MLOps & Model Serving", desc: "MLflow, Docker, FastAPI model endpoints, monitoring drift." },
      { week: "Week 9", title: "AI Product Capstone", desc: "Build and ship an end-to-end AI-powered web app." },
    ],
  },
  {
    title: "Cloud Computing",
    instructor: "Sneha Verma",
    desc: "Design and manage scalable cloud infrastructure on AWS, Azure, GCP.",
    rating: "4.7", reviews: "1.5K", duration: "22 hrs", price: "₹999",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80",
    color: "from-sky-500 to-blue-400",
    curriculum: [
      { week: "Week 1–2", title: "Cloud Fundamentals & AWS Core", desc: "EC2, S3, IAM, VPC, cost optimisation basics." },
      { week: "Week 3–4", title: "Containers & Serverless", desc: "Docker, ECS, Lambda, API Gateway, event-driven patterns." },
      { week: "Week 5–6", title: "Multi-Cloud & Azure/GCP", desc: "Azure VMs, GKE, cross-cloud networking strategies." },
      { week: "Week 7–8", title: "DevOps & CI/CD Pipelines", desc: "Terraform IaC, GitHub Actions, CodePipeline, blue-green deploys." },
      { week: "Week 9", title: "Cloud Architecture Capstone", desc: "Design a resilient 3-tier app and present the architecture review." },
    ],
  },
  {
    title: "Web Development",
    instructor: "Karan Singh",
    desc: "Create responsive, modern web applications from front to back.",
    rating: "4.8", reviews: "4.0K", duration: "28 hrs", price: "₹999",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=80",
    color: "from-emerald-500 to-teal-400",
    curriculum: [
      { week: "Week 1–2", title: "HTML, CSS & JavaScript Fundamentals", desc: "Semantic HTML5, Flexbox/Grid, ES6+ features." },
      { week: "Week 3–4", title: "React & State Management", desc: "Components, hooks, Context API, React Query." },
      { week: "Week 5–6", title: "Backend with Node.js & Express", desc: "REST APIs, JWT auth, MongoDB with Mongoose." },
      { week: "Week 7–8", title: "Full-Stack Integration & Testing", desc: "Next.js, end-to-end testing with Playwright, CI/CD." },
      { week: "Week 9", title: "Production-Grade App Capstone", desc: "Deploy a full-stack SaaS MVP with auth, payments, and analytics." },
    ],
  },
  {
    title: "Software Engineering",
    instructor: "Meera Iyer",
    desc: "Develop robust software solutions and master complex algorithms.",
    rating: "4.9", reviews: "2.7K", duration: "26 hrs", price: "₹999",
    image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=600&q=80",
    color: "from-amber-500 to-yellow-400",
    curriculum: [
      { week: "Week 1–2", title: "DSA & Problem-Solving Patterns", desc: "Arrays, linked lists, trees, graphs, sliding window, two pointers." },
      { week: "Week 3–4", title: "System Design Fundamentals", desc: "CAP theorem, load balancing, caching, database sharding." },
      { week: "Week 5–6", title: "Design Patterns & Clean Code", desc: "SOLID principles, Gang of Four patterns, refactoring techniques." },
      { week: "Week 7–8", title: "Distributed Systems", desc: "Microservices, message queues (Kafka), event sourcing, CQRS." },
      { week: "Week 9", title: "Mock Interviews & Portfolio Capstone", desc: "Live coding rounds, system design whiteboard, GitHub portfolio." },
    ],
  },
];

export function FeaturedCourses() {
  const [activeTab, setActiveTab] = useState(0);
  const [bookmarked, setBookmarked] = useState<number[]>([]);

  const toggleBookmark = (idx: number) =>
    setBookmarked((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );

  return (
    <section className="py-24 bg-[#FAFAFA]">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-4">
          <span className="inline-block px-4 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-semibold mb-4">
            Our Courses
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#111827] mb-4">
            Featured Courses
          </h2>
          <p className="text-[#4B5563] text-lg max-w-xl mx-auto">
            Handpicked courses loved by learners. Click any course to explore its full curriculum.
          </p>
        </div>

        {/* Tab Bar */}
        <div className="flex flex-wrap justify-center gap-2 mt-10 mb-0">
          {courses.map((course, idx) => (
            <button
              key={idx}
              data-testid={`tab-course-${idx}`}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                activeTab === idx
                  ? "bg-[#FF6B00] text-white border-[#FF6B00] shadow-md shadow-[#FF6B00]/20"
                  : "bg-white text-[#4B5563] border-gray-200 hover:border-[#FF6B00] hover:text-[#FF6B00]"
              }`}
            >
              {course.title}
            </button>
          ))}
        </div>

        {/* Active Course Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden flex flex-col lg:flex-row"
          >
            {/* Left: Course Card */}
            <div className="lg:w-5/12 flex flex-col">
              <div className={`relative h-52 bg-gradient-to-br ${courses[activeTab].color} flex items-center justify-center overflow-hidden`}>
                <img
                  src={courses[activeTab].image}
                  alt={courses[activeTab].title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60"
                />
                <button
                  data-testid={`btn-bookmark-${activeTab}`}
                  onClick={() => toggleBookmark(activeTab)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow"
                >
                  <Bookmark className={`w-4 h-4 ${bookmarked.includes(activeTab) ? "fill-[#FF6B00] text-[#FF6B00]" : "text-gray-400"}`} />
                </button>
                <h3 className="relative z-10 text-3xl font-extrabold text-white drop-shadow-lg px-6 text-center">
                  {courses[activeTab].title}
                </h3>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs text-[#4B5563] mb-3">by {courses[activeTab].instructor}</p>

                <div className="flex items-center gap-2 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(Number(courses[activeTab].rating)) ? "fill-[#FF6B00] text-[#FF6B00]" : "text-gray-200 fill-gray-200"}`} />
                  ))}
                  <span className="text-[#FF6B00] font-bold text-sm">{courses[activeTab].rating}</span>
                  <span className="text-[#4B5563] text-xs">({courses[activeTab].reviews})</span>
                  <span className="ml-auto text-xs text-[#4B5563]">{courses[activeTab].duration}</span>
                </div>

                <p className="text-sm text-[#4B5563] mb-6 flex-1">{courses[activeTab].desc}</p>

                <div className="flex items-center justify-between mt-auto">
                  <span className="text-2xl font-bold text-[#111827]">{courses[activeTab].price}</span>
                  <Button
                    data-testid={`btn-enroll-${activeTab}`}
                    className="bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white px-6 transition-all duration-300"
                  >
                    Start Learning →
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: Curriculum Timeline */}
            <div className="lg:w-7/12 p-8 bg-gray-50 border-t lg:border-t-0 lg:border-l border-gray-200">
              <h4 className="text-lg font-bold text-[#111827] mb-6">
                📋 Course Curriculum
              </h4>
              <ol className="relative space-y-0">
                {courses[activeTab].curriculum.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.07 }}
                    className="flex gap-4 group"
                  >
                    {/* Timeline spine */}
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs transition-colors duration-300 ${idx === courses[activeTab].curriculum.length - 1 ? "bg-[#FF6B00] text-white" : "bg-white border-2 border-[#FF6B00] text-[#FF6B00]"}`}>
                        {idx === courses[activeTab].curriculum.length - 1
                          ? <CheckCircle2 className="w-4 h-4" />
                          : idx + 1}
                      </div>
                      {idx < courses[activeTab].curriculum.length - 1 && (
                        <div className="w-px flex-1 bg-[#FF6B00]/20 my-1 min-h-[2rem]" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-6">
                      <span className="inline-block text-xs font-semibold text-[#FF6B00] bg-[#FF6B00]/10 rounded-full px-2 py-0.5 mb-1">
                        {item.week}
                      </span>
                      <p className="font-bold text-[#111827] text-sm">{item.title}</p>
                      <p className="text-xs text-[#4B5563] mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </ol>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
