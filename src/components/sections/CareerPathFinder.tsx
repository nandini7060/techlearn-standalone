import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, GraduationCap, Briefcase, ArrowRight } from "lucide-react";

const paths = {
  student: {
    beginner: {
      label: "Web Development",
      desc: "Start with HTML/CSS/JavaScript, then React and Node.js. Perfect for building your first portfolio.",
      duration: "6 months",
      salary: "3–6 LPA",
      tag: "Most Popular for Students",
    },
    career: {
      label: "Data Science",
      desc: "Learn Python, statistics, and ML. Ideal if you want to crack high-paying analytics roles at top firms.",
      duration: "6–9 months",
      salary: "6–12 LPA",
      tag: "High Demand",
    },
    advanced: {
      label: "AI & Machine Learning",
      desc: "Deep learning, NLP, and MLOps. Best for final-year students targeting research or product AI roles.",
      duration: "9 months",
      salary: "10–20 LPA",
      tag: "Future-Proof",
    },
  },
  professional: {
    beginner: {
      label: "Cloud Computing",
      desc: "AWS, Azure, Terraform — upskill your infrastructure knowledge and unlock DevOps/cloud roles.",
      duration: "4 months",
      salary: "12–22 LPA",
      tag: "Fast Transition",
    },
    career: {
      label: "Cybersecurity",
      desc: "Ethical hacking, SIEM, and incident response. High-growth field with massive talent shortage.",
      duration: "5 months",
      salary: "15–30 LPA",
      tag: "Fastest Growing",
    },
    advanced: {
      label: "Software Engineering",
      desc: "System design, DSA, and distributed systems. The path to FAANG and senior engineering roles.",
      duration: "6 months",
      salary: "20–50 LPA",
      tag: "Top Earners",
    },
  },
};

const profileOptions = [
  { key: "student", label: "College Student", icon: GraduationCap },
  { key: "professional", label: "Working Professional", icon: Briefcase },
] as const;

const goalOptions = [
  { key: "beginner", label: "Land my first tech job" },
  { key: "career", label: "Switch to a high-growth domain" },
  { key: "advanced", label: "Break into top-tier companies" },
] as const;

type Profile = keyof typeof paths;
type Goal = keyof typeof paths.student;

export function CareerPathFinder() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [goal, setGoal] = useState<Goal | null>(null);

  const result = profile && goal ? paths[profile][goal] : null;

  return (
    <section className="py-20 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FF6B00]/10 text-[#FF6B00] text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" /> Smart Career Path Finder
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#111827] mb-3">
            Find Your Ideal Learning Track
          </h2>
          <p className="text-[#4B5563] text-base max-w-lg mx-auto">
            Answer two quick questions and we'll recommend the perfect course path for you.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-8 space-y-8">
          {/* Step 1: Profile */}
          <div>
            <p className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4">
              Step 1 — Who are you?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileOptions.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  data-testid={`btn-profile-${key}`}
                  onClick={() => { setProfile(key); setGoal(null); }}
                  className={`flex items-center gap-4 p-5 rounded-xl border-2 text-left transition-all duration-300 ${
                    profile === key
                      ? "border-[#FF6B00] bg-[#FF6B00]/5 shadow-md shadow-[#FF6B00]/10"
                      : "border-gray-200 hover:border-[#FF6B00]/50 hover:bg-gray-50"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 transition-colors ${profile === key ? "bg-[#FF6B00] text-white" : "bg-gray-100 text-[#4B5563]"}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`font-semibold text-base ${profile === key ? "text-[#FF6B00]" : "text-[#111827]"}`}>
                    {label}
                  </span>
                  {profile === key && (
                    <span className="ml-auto w-5 h-5 rounded-full bg-[#FF6B00] flex items-center justify-center text-white text-xs font-bold shrink-0">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Goal — only shows once profile is picked */}
          <AnimatePresence>
            {profile && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-bold text-[#111827] uppercase tracking-wider mb-4">
                  Step 2 — What's your goal?
                </p>
                <div className="space-y-3">
                  {goalOptions.map(({ key, label }) => (
                    <label
                      key={key}
                      data-testid={`label-goal-${key}`}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        goal === key
                          ? "border-[#FF6B00] bg-[#FF6B00]/5"
                          : "border-gray-200 hover:border-[#FF6B00]/40 hover:bg-gray-50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="goal"
                        value={key}
                        checked={goal === key}
                        onChange={() => setGoal(key)}
                        className="accent-[#FF6B00] w-4 h-4 shrink-0"
                      />
                      <span className={`font-medium ${goal === key ? "text-[#FF6B00]" : "text-[#111827]"}`}>
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result Card */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl border-2 border-[#FF6B00] bg-gradient-to-br from-[#FF6B00]/5 to-orange-50 p-6 shadow-lg shadow-[#FF6B00]/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FF6B00] flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="text-xs font-bold text-[#FF6B00] uppercase tracking-wider">
                        Recommended Track
                      </p>
                      <span className="px-2 py-0.5 bg-[#FF6B00] text-white text-xs font-bold rounded-full">
                        {result.tag}
                      </span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#111827] mb-2">{result.label}</h3>
                    <p className="text-[#4B5563] text-sm mb-4 leading-relaxed">{result.desc}</p>
                    <div className="flex flex-wrap gap-4 text-sm mb-5">
                      <span className="flex items-center gap-1.5 font-semibold text-[#111827]">
                        ⏱ <span>{result.duration}</span>
                      </span>
                      <span className="flex items-center gap-1.5 font-semibold text-green-700">
                        💼 <span>{result.salary} avg. package</span>
                      </span>
                    </div>
                    <button
                      data-testid="btn-explore-track"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF6B00] hover:bg-[#FF6B00]/90 text-white font-bold rounded-xl transition-all duration-300 shadow hover:shadow-lg"
                    >
                      Explore {result.label} Track <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
