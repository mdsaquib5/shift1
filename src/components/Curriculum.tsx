"use client";

const tools = [
  { name: "Docker", category: "Containers" },
  { name: "Kubernetes", category: "Orchestration" },
  { name: "Jenkins", category: "CI/CD" },
  { name: "GitHub Actions", category: "CI/CD" },
  { name: "Terraform", category: "IaC" },
  { name: "Ansible", category: "Config Mgmt" },
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "GCP", category: "Cloud" },
  { name: "Linux", category: "OS" },
  { name: "Python", category: "Scripting" },
  { name: "Bash", category: "Scripting" },
  { name: "Prometheus", category: "Monitoring" },
  { name: "Grafana", category: "Monitoring" },
  { name: "Git", category: "Version Control" },
  { name: "Helm", category: "Package Mgmt" },
  { name: "ArgoCD", category: "GitOps" },
  { name: "Nginx", category: "Web Server" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Redis", category: "Cache" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "PyTorch", category: "AI/ML" },
  { name: "OpenAI", category: "AI/ML" },
  { name: "LangChain", category: "AI/ML" },
];

const categoryColors: Record<string, string> = {
  Containers: "from-blue-500/20 to-blue-600/10 border-blue-500/20 text-blue-300",
  Orchestration: "from-indigo-500/20 to-indigo-600/10 border-indigo-500/20 text-indigo-300",
  "CI/CD": "from-green-500/20 to-green-600/10 border-green-500/20 text-green-300",
  IaC: "from-orange-500/20 to-orange-600/10 border-orange-500/20 text-orange-300",
  "Config Mgmt": "from-rose-500/20 to-rose-600/10 border-rose-500/20 text-rose-300",
  Cloud: "from-cyan-500/20 to-cyan-600/10 border-cyan-500/20 text-cyan-300",
  OS: "from-yellow-500/20 to-yellow-600/10 border-yellow-500/20 text-yellow-300",
  Scripting: "from-emerald-500/20 to-emerald-600/10 border-emerald-500/20 text-emerald-300",
  Monitoring: "from-purple-500/20 to-purple-600/10 border-purple-500/20 text-purple-300",
  "Version Control": "from-pink-500/20 to-pink-600/10 border-pink-500/20 text-pink-300",
  "Package Mgmt": "from-teal-500/20 to-teal-600/10 border-teal-500/20 text-teal-300",
  GitOps: "from-violet-500/20 to-violet-600/10 border-violet-500/20 text-violet-300",
  "Web Server": "from-lime-500/20 to-lime-600/10 border-lime-500/20 text-lime-300",
  Database: "from-amber-500/20 to-amber-600/10 border-amber-500/20 text-amber-300",
  Cache: "from-red-500/20 to-red-600/10 border-red-500/20 text-red-300",
  "AI/ML": "from-fuchsia-500/20 to-fuchsia-600/10 border-fuchsia-500/20 text-fuchsia-300",
};

export default function Curriculum() {
  return (
    <section className="relative py-20 sm:py-28 bg-gray-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-primary-600/[0.04] blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <span className="text-xs font-medium text-primary-300 tracking-wide uppercase">
              Tech Stack
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Tools &amp; Technologies You&apos;ll Master
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Industry-standard tools used by top companies. Learn the same stack
            that powers Netflix, Google, and Amazon.
          </p>
        </div>

        {/* Tools grid */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          {tools.map((tool) => {
            const colorClass =
              categoryColors[tool.category] ||
              "from-gray-500/20 to-gray-600/10 border-gray-500/20 text-gray-300";
            return (
              <div key={tool.name} className="group relative">
                <div
                  className={`relative overflow-hidden flex items-center gap-3 px-5 py-3 rounded-xl border bg-gradient-to-br ${colorClass} transition-all duration-500 hover:scale-105 cursor-default`}
                >
                  {/* Shine */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                    <div className="absolute inset-0 -left-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/[0.08] to-transparent w-full h-full" />
                  </div>

                  <span className="text-sm font-semibold relative z-10">
                    {tool.name}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider opacity-60 relative z-10">
                    {tool.category}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
