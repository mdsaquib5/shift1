"use client";

const instructors = [
  {
    name: "Arun Mehta",
    role: "DevOps Architect",
    company: "Ex-Google",
    avatar: "AM",
    bio: "15+ years in DevOps & Cloud. Led infrastructure at scale for 100M+ users. AWS & CKA certified.",
    specialties: ["Kubernetes", "AWS", "CI/CD"],
  },
  {
    name: "Kavitha Rajan",
    role: "Senior SRE",
    company: "Ex-Amazon",
    avatar: "KR",
    bio: "12+ years in Site Reliability Engineering. Expert in observability, incident management, and infrastructure automation.",
    specialties: ["Terraform", "Monitoring", "Linux"],
  },
  {
    name: "Mohammed Farhan",
    role: "AI/ML Lead",
    company: "Ex-Microsoft",
    avatar: "MF",
    bio: "10+ years in AI/ML. Published researcher in NLP. Built production ML systems serving millions of users.",
    specialties: ["TensorFlow", "NLP", "MLOps"],
  },
  {
    name: "Deepa Krishnan",
    role: "Cloud Solutions Architect",
    company: "Ex-Netflix",
    avatar: "DK",
    bio: "13+ years in cloud architecture. Designed multi-region, fault-tolerant systems. GCP & Azure expert.",
    specialties: ["GCP", "Azure", "Docker"],
  },
];

export default function Instructors() {
  return (
    <section className="relative py-20 sm:py-28 bg-gray-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-500/[0.03] blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 mb-6">
            <span className="text-xs font-medium text-accent-300 tracking-wide uppercase">
              Mentors
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Learn From the Best
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Our instructors come from top tech companies and bring real-world
            experience to every session.
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {instructors.map((instructor) => (
            <div key={instructor.name} className="group relative">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 text-center transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04]">
                {/* Shine */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute inset-0 -left-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/[0.05] to-transparent w-full h-full" />
                </div>

                {/* Avatar */}
                <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-white/[0.1] flex items-center justify-center mb-5 transition-all duration-500 group-hover:from-primary-500/30 group-hover:to-accent-500/30 group-hover:border-white/[0.15]">
                  <span className="text-lg font-bold text-white">
                    {instructor.avatar}
                  </span>
                </div>

                {/* Info */}
                <h3 className="text-lg font-semibold text-white mb-1">
                  {instructor.name}
                </h3>
                <p className="text-sm text-primary-400 font-medium mb-0.5">
                  {instructor.role}
                </p>
                <p className="text-xs text-gray-500 mb-4">
                  {instructor.company}
                </p>
                <p className="text-xs text-gray-500 leading-relaxed mb-5 group-hover:text-gray-400 transition-colors duration-500">
                  {instructor.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap justify-center gap-1.5">
                  {instructor.specialties.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider rounded-full bg-white/[0.04] border border-white/[0.06] text-gray-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
