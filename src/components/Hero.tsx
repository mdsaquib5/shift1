"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
      {/* === LAYER 1: Grid Background Pattern === */}
      <div className="absolute inset-0">
        <svg
          className="absolute inset-0 w-full h-full animate-grid-fade"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {/* Radial mask over grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(3,7,18,0.8)_70%)]" />
      </div>

      {/* === LAYER 2: Animated Gradient Orbs === */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary orb - top right */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary-600/20 blur-[120px] animate-pulse-glow" />
        {/* Accent orb - bottom left */}
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent-500/15 blur-[120px] animate-pulse-glow-delayed" />
        {/* Center subtle orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-primary-500/5 blur-[100px] animate-float-slow" />
      </div>

      {/* === LAYER 3: Floating Particles === */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-[15%] left-[10%] w-2 h-2 rounded-full bg-primary-400/40 animate-float" />
        <div className="absolute top-[25%] right-[15%] w-1.5 h-1.5 rounded-full bg-accent-400/40 animate-float-slow" />
        <div className="absolute top-[60%] left-[20%] w-1 h-1 rounded-full bg-primary-300/30 animate-float-slower" />
        <div className="absolute top-[70%] right-[25%] w-2.5 h-2.5 rounded-full bg-primary-500/20 animate-float" />
        <div className="absolute top-[40%] left-[70%] w-1.5 h-1.5 rounded-full bg-accent-300/30 animate-float-slow" />
        <div className="absolute top-[80%] left-[50%] w-1 h-1 rounded-full bg-primary-400/25 animate-float-slower" />
        <div className="absolute top-[10%] left-[50%] w-2 h-2 rounded-full bg-accent-500/20 animate-float-slow" />
        <div className="absolute top-[50%] left-[5%] w-1.5 h-1.5 rounded-full bg-primary-300/35 animate-float" />
      </div>

      {/* === LAYER 4: Decorative Lines === */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary-500/10 to-transparent" />
        <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-accent-500/8 to-transparent" />
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/8 to-transparent" />
      </div>

      {/* === LAYER 5: Content === */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24">
        {/* Badge */}
        <div className="animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-500/10 border border-primary-500/20 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
            <span className="text-xs font-medium text-primary-300 tracking-wide uppercase">
              New Batch Starting Soon
            </span>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="animate-slide-up-delayed">
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
            Master DevOps.
          </span>
          <span className="block text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mt-2">
            <span className="bg-gradient-to-r from-primary-400 via-primary-300 to-accent-400 bg-clip-text text-transparent">
              Transform Your Career.
            </span>
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed animate-slide-up-delayed-2">
          Industry-ready DevOps training with hands-on labs, real-world projects,
          and expert mentorship. From CI/CD to Kubernetes — we&apos;ve got you covered.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-slide-up-delayed-2">
          <Link
            href="/get-started"
            className="group relative inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Explore Courses</span>
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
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
          <Link
            href="/demo"
            className="group inline-flex items-center gap-2 px-8 py-3.5 border border-white/[0.12] text-gray-300 hover:text-white font-semibold rounded-xl transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.2]"
          >
            <svg
              className="w-5 h-5 text-primary-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.91 11.672a.375.375 0 010 .656l-5.603 3.113a.375.375 0 01-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112z"
              />
            </svg>
            <span>Watch Demo</span>
          </Link>
        </div>

        {/* Trust Stats */}
        <div className="mt-16 sm:mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-delayed">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-white">
              5K+
            </div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">
              Students Trained
            </div>
          </div>
          <div className="text-center border-x border-white/[0.08]">
            <div className="text-2xl sm:text-3xl font-bold text-white">
              95%
            </div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">
              Placement Rate
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-bold text-white">
              50+
            </div>
            <div className="text-xs sm:text-sm text-gray-500 mt-1">
              Expert Mentors
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 sm:mt-20 animate-fade-in-delayed">
          <div className="flex flex-col items-center gap-2 text-gray-600">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-5 h-8 rounded-full border border-gray-700 flex items-start justify-center p-1.5">
              <div className="w-1 h-2 rounded-full bg-gray-500 animate-bounce" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
