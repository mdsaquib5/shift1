"use client";

const companies = [
  { name: "Google", logo: "G" },
  { name: "Microsoft", logo: "M" },
  { name: "Amazon", logo: "A" },
  { name: "Meta", logo: "f" },
  { name: "Apple", logo: "" },
  { name: "Netflix", logo: "N" },
  { name: "Flipkart", logo: "F" },
  { name: "Infosys", logo: "I" },
  { name: "TCS", logo: "T" },
  { name: "Wipro", logo: "W" },
  { name: "Accenture", logo: "Ac" },
  { name: "IBM", logo: "IBM" },
];

function CompanyLogo({ name, logo }: { name: string; logo: string }) {
  return (
    <div className="group relative flex-shrink-0 mx-6 sm:mx-8">
      <div className="relative overflow-hidden flex items-center gap-2.5 px-6 py-3 rounded-xl border border-white/[0.06] bg-white/[0.02] transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.05]">
        {/* Shine effect on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100">
          <div className="absolute inset-0 -left-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/[0.07] to-transparent w-full h-full" />
        </div>

        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-white/[0.1] to-white/[0.04] flex items-center justify-center border border-white/[0.08]">
          <span className="text-sm font-bold text-gray-400 group-hover:text-white transition-colors duration-300">
            {logo}
          </span>
        </div>
        <span className="text-sm font-medium text-gray-500 group-hover:text-gray-300 transition-colors duration-300 whitespace-nowrap">
          {name}
        </span>
      </div>
    </div>
  );
}

export default function Alumni() {
  return (
    <section className="relative py-16 sm:py-20 bg-gray-950 overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-[0.2em]">
          Our Alumni Work At
        </p>
      </div>

      {/* Marquee container */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-r from-gray-950 to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-40 bg-gradient-to-l from-gray-950 to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {/* First set */}
          {companies.map((company) => (
            <CompanyLogo
              key={`a-${company.name}`}
              name={company.name}
              logo={company.logo}
            />
          ))}
          {/* Duplicate for seamless loop */}
          {companies.map((company) => (
            <CompanyLogo
              key={`b-${company.name}`}
              name={company.name}
              logo={company.logo}
            />
          ))}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
    </section>
  );
}
