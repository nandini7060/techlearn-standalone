import { Link } from "wouter";
import { Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

const companies = [
  {
    name: "TCS",
    svg: (
      <svg viewBox="0 0 40 20" className="w-8 h-4 fill-current">
        <text x="0" y="15" fontSize="14" fontWeight="bold">TCS</text>
      </svg>
    ),
  },
  {
    name: "Infosys",
    svg: (
      <svg viewBox="0 0 60 20" className="w-10 h-4 fill-current">
        <text x="0" y="15" fontSize="11" fontWeight="bold">Infosys</text>
      </svg>
    ),
  },
  {
    name: "Wipro",
    svg: (
      <svg viewBox="0 0 50 20" className="w-9 h-4 fill-current">
        <text x="0" y="15" fontSize="12" fontWeight="bold">Wipro</text>
      </svg>
    ),
  },
  {
    name: "Cognizant",
    svg: (
      <svg viewBox="0 0 80 20" className="w-14 h-4 fill-current">
        <text x="0" y="15" fontSize="11" fontWeight="bold">Cognizant</text>
      </svg>
    ),
  },
  {
    name: "Accenture",
    svg: (
      <svg viewBox="0 0 80 20" className="w-14 h-4 fill-current">
        <text x="0" y="15" fontSize="11" fontWeight="bold">Accenture</text>
      </svg>
    ),
  },
  {
    name: "HCL",
    svg: (
      <svg viewBox="0 0 40 20" className="w-8 h-4 fill-current">
        <text x="0" y="15" fontSize="14" fontWeight="bold">HCL</text>
      </svg>
    ),
  },
  {
    name: "Tech Mahindra",
    svg: (
      <svg viewBox="0 0 100 20" className="w-16 h-4 fill-current">
        <text x="0" y="15" fontSize="10" fontWeight="bold">Tech Mahindra</text>
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-[#111827] text-white pt-16 pb-10">
      <div className="container mx-auto px-4 md:px-6">

        {/* Placement Network Strip */}
        <div className="mb-12 pb-10 border-b border-white/10">
          <p className="text-center text-white/50 text-xs font-semibold uppercase tracking-widest mb-6">
            Our Graduates Work At
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {companies.map((c) => (
              <div
                key={c.name}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-[#FF6B00]/30 transition-all duration-300 cursor-default"
              >
                <span className="text-white/70">{c.svg}</span>
                <span className="text-sm font-semibold text-white/80">{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Logo + Tagline */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-1">
            <span className="text-2xl font-bold text-[#FF6B00]">Tech</span>
            <span className="text-2xl font-bold text-white">Learn</span>
          </Link>
          <p className="mt-3 text-gray-400 max-w-sm text-sm leading-relaxed">
            Empowering careers through accessible, high-quality tech education. Your journey to success starts here.
          </p>
        </div>

        {/* 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          <div>
            <h4 className="font-bold text-base mb-5 text-white">Top Categories</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {["Data Science", "Web Development", "AI & ML", "Cloud Computing", "Cybersecurity"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-[#FF6B00] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-base mb-5 text-white">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {["About", "Careers", "Blog", "Press", "Partners"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-[#FF6B00] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-base mb-5 text-white">Support</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {["Contact Us", "FAQs", "Privacy Policy", "Terms of Service", "Refund Policy"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-[#FF6B00] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-base mb-5 text-white">Download Our App</h4>
            <div className="space-y-3">
              {/* Apple App Store */}
              <a
                href="#"
                data-testid="btn-app-store"
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 hover:border-[#FF6B00]/40 transition-all duration-300 group max-w-[200px]"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white shrink-0" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <span className="flex flex-col">
                  <span className="text-[10px] text-white/50 leading-none">Download on the</span>
                  <span className="text-sm font-semibold text-white leading-tight">App Store</span>
                </span>
              </a>

              {/* Google Play Store */}
              <a
                href="#"
                data-testid="btn-play-store"
                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 hover:border-[#FF6B00]/40 transition-all duration-300 group max-w-[200px]"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.18 23.76c.3.16.64.2.98.1l13.26-7.65-2.99-3.01-11.25 10.56z" fill="#EA4335"/>
                  <path d="M22.47 10.27L19.1 8.33l-3.34 3.34 3.34 3.34 3.4-1.96c.97-.56.97-2.02-.03-2.78z" fill="#FBBC04"/>
                  <path d="M3.18.24A1.5 1.5 0 001.5 1.73v20.54c0 .6.33 1.13.84 1.42L14.77 12 3.18.24z" fill="#4285F4"/>
                  <path d="M3.18.24L14.77 12l2.99-3.01L4.16.14a1.5 1.5 0 00-.98.1z" fill="#34A853"/>
                </svg>
                <span className="flex flex-col">
                  <span className="text-[10px] text-white/50 leading-none">Get it on</span>
                  <span className="text-sm font-semibold text-white leading-tight">Google Play</span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex gap-4">
            {[
              { Icon: Twitter, label: "Twitter" },
              { Icon: Linkedin, label: "LinkedIn" },
              { Icon: Instagram, label: "Instagram" },
              { Icon: Youtube, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                data-testid={`link-social-${label.toLowerCase()}`}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-[#FF6B00] hover:bg-[#FF6B00]/10 transition-all duration-300"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <p className="text-sm text-gray-500">
            © 2025 TechLearn. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
