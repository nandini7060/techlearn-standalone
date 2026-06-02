import { Building2, GraduationCap } from "lucide-react";

export function UniversityMarquee() {
  const universities = [
    "Amity University", "IIT Bombay", "Delhi University", "VIT", 
    "Manipal", "BITS Pilani", "NIT Trichy", "SRM University",
    "Amity University", "IIT Bombay", "Delhi University", "VIT", 
    "Manipal", "BITS Pilani", "NIT Trichy", "SRM University"
  ];

  return (
    <section className="py-16 bg-white overflow-hidden border-y border-border">
      <div className="container mx-auto px-4 mb-8">
        <h2 className="text-2xl font-bold text-center text-foreground">Built with Leading Universities</h2>
      </div>
      
      <div className="relative w-full flex overflow-hidden">
        <div className="flex w-max animate-marquee gap-8 pl-8">
          {universities.map((uni, idx) => (
            <div 
              key={idx} 
              className="flex items-center gap-3 px-6 py-3 rounded-full bg-secondary text-foreground font-semibold whitespace-nowrap border border-border"
            >
              {idx % 2 === 0 ? <Building2 className="w-5 h-5 text-primary" /> : <GraduationCap className="w-5 h-5 text-primary" />}
              {uni}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
