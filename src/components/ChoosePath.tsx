"use client";

import Link from "next/link";

interface PathCard {
  title: string;
  gradient: string;
  glowColor: string;
  iconPath: string;
  features: string[];
  price: string;
  ctaText: string;
  ctaHref: string;
  badge?: string;
}

const paths: PathCard[] = [
  {
    title: "Artificial Intelligence",
    gradient: "from-violet-600/20 via-purple-600/10 to-fuchsia-600/20",
    glowColor: "violet",
    iconPath:
      "M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z",
    features: [
      "Machine Learning & Deep Learning",
      "Natural Language Processing",
      "Computer Vision & AI Models",
      "Hands-on AI Projects",
      "Placement Support Included",
    ],
    price: "29,999",
    ctaText: "Enroll in AI Program",
    ctaHref: "/programs/ai",
    badge: "Most Popular",
  },
  {
    title: "DevOps & Cloud",
    gradient: "from-primary-600/20 via-blue-600/10 to-accent-600/20",
    glowColor: "primary",
    iconPath:
      "M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125",
    features: [
      "Docker, Kubernetes & Cloud",
      "CI/CD Pipelines & Automation",
      "Infrastructure as Code",
      "Industry Projects",
      "Job Placement Help",
    ],
    price: "14,999",
    ctaText: "Enroll in DevOps Program",
    ctaHref: "/programs/devops",
  },
];

export default function ChoosePath() {
  return (
    <section className="relative py-20 sm:py-28 bg-gray-950 overflow-hidden">
      {/* Background subtle grid */}
      <div className="absolute inset-0 opacity-30">
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="path-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#path-grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
            <span className="text-xs font-medium text-primary-300 tracking-wide uppercase">
              Programs
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Choose Your Path
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Pick the career track that fits your goals. Both paths include
            mentorship, projects, and job support.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {paths.map((path) => (
            <div key={path.title} className="group relative">
              {/* Outer glow on hover */}
              <div
                className={`absolute -inset-px rounded-2xl bg-gradient-to-b ${path.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm`}
              />

              {/* Card */}
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gray-950/80 backdrop-blur-sm p-8 sm:p-10 transition-all duration-500 group-hover:border-white/[0.12]">
                {/* Shine sweep on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute inset-0 -left-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/[0.04] to-transparent w-full h-full" />
                </div>

                {/* Top corner glow */}
                <div
                  className={`absolute -top-20 -right-20 w-40 h-40 rounded-full ${
                    path.glowColor === "violet"
                      ? "bg-violet-500/10"
                      : "bg-primary-500/10"
                  } blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                />

                {/* Badge */}
                {path.badge && (
                  <div className="absolute top-6 right-6 sm:top-8 sm:right-8">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                      {path.badge}
                    </span>
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 border transition-all duration-500 ${
                    path.glowColor === "violet"
                      ? "bg-violet-500/10 border-violet-500/20 group-hover:bg-violet-500/20 group-hover:border-violet-500/30"
                      : "bg-primary-500/10 border-primary-500/20 group-hover:bg-primary-500/20 group-hover:border-primary-500/30"
                  }`}
                >
                  <svg
                    className={`w-6 h-6 transition-colors duration-500 ${
                      path.glowColor === "violet"
                        ? "text-violet-400"
                        : "text-primary-400"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={path.iconPath}
                    />
                  </svg>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
                  {path.title}
                </h3>

                {/* Features */}
                <ul className="space-y-3.5 mb-8">
                  {path.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-gray-400 group-hover:text-gray-300 transition-colors duration-500"
                    >
                      <svg
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 transition-colors duration-500 ${
                          path.glowColor === "violet"
                            ? "text-violet-400/70 group-hover:text-violet-400"
                            : "text-accent-400/70 group-hover:text-accent-400"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.5 12.75l6 6 9-13.5"
                        />
                      </svg>
                      <span className="text-sm sm:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent mb-8" />

                {/* Price */}
                <div className="mb-6">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">
                    Starting from
                  </span>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-sm text-gray-400">&#8377;</span>
                    <span className="text-3xl sm:text-4xl font-bold text-white">
                      {path.price}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <Link
                  href={path.ctaHref}
                  className={`group/btn relative inline-flex items-center justify-center gap-2 w-full px-6 py-3.5 font-semibold text-sm rounded-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                    path.glowColor === "violet"
                      ? "bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white hover:shadow-lg hover:shadow-violet-500/25"
                      : "bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white hover:shadow-lg hover:shadow-primary-500/25"
                  }`}
                >
                  <span>{path.ctaText}</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
