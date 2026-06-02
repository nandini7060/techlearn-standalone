export function PlacementSlider() {
  const companies = [
    "TCS", "Cognizant", "Accenture", "Wipro", "Infosys", "HCL", "Tech Mahindra", "Capgemini",
    "TCS", "Cognizant", "Accenture", "Wipro", "Infosys", "HCL", "Tech Mahindra", "Capgemini"
  ];

  return (
    <section className="py-16 bg-white overflow-hidden border-y border-border">
      <div className="container mx-auto px-4 mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-foreground">Our Prestige Network</h2>
      </div>
      
      <div className="relative w-full flex overflow-hidden">
        <div className="flex w-max animate-marquee-slow gap-8 pl-8">
          {companies.map((company, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-center px-8 py-4 rounded-xl bg-primary/5 text-primary font-bold text-xl whitespace-nowrap border border-primary/10 min-w-[200px]"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
