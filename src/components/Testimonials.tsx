"use client";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "DevOps Engineer at Google",
    avatar: "RS",
    content:
      "Shifttotech completely changed my career. I went from a support role to a DevOps Engineer at Google in just 6 months. The hands-on labs and mentorship were game-changing.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "Cloud Architect at Microsoft",
    avatar: "PP",
    content:
      "The curriculum is incredibly well-structured. I loved how every concept was backed by real-world projects. The placement team helped me land my dream role.",
    rating: 5,
  },
  {
    name: "Amit Kumar",
    role: "SRE at Amazon",
    avatar: "AK",
    content:
      "Best investment I made in my career. The Kubernetes and Terraform modules were exceptional. My mentor was always available for doubt clearing. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sneha Reddy",
    role: "ML Engineer at Flipkart",
    avatar: "SR",
    content:
      "The AI program at Shifttotech is outstanding. From ML fundamentals to deploying models in production, everything was covered with real-world context.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Platform Engineer at Netflix",
    avatar: "VS",
    content:
      "I had zero cloud experience before joining. Within 4 months, I was confident enough to clear AWS and CKA certifications. The support never stops even after placement.",
    rating: 5,
  },
  {
    name: "Ananya Gupta",
    role: "DevOps Lead at Infosys",
    avatar: "AG",
    content:
      "What sets Shifttotech apart is their focus on practical skills. No fluff — just real tools, real projects, and real results. I got promoted within 3 months of completing the course.",
    rating: 5,
  },
];

function StarIcon() {
  return (
    <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Testimonials() {
  return (
    <section className="relative py-20 sm:py-28 bg-gray-950 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <span className="text-xs font-medium text-amber-300 tracking-wide uppercase">
              Testimonials
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            What Our Students Say
          </h2>
          <p className="mt-4 text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Real stories from engineers who transformed their careers with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="group relative">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-500 hover:border-white/[0.12] hover:bg-white/[0.04] h-full flex flex-col">
                {/* Shine */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <div className="absolute inset-0 -left-full group-hover:animate-shine bg-gradient-to-r from-transparent via-white/[0.05] to-transparent w-full h-full" />
                </div>

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </div>

                {/* Content */}
                <p className="text-sm text-gray-400 leading-relaxed mb-6 flex-1 group-hover:text-gray-300 transition-colors duration-500">
                  &ldquo;{t.content}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500/30 to-accent-500/30 flex items-center justify-center border border-white/[0.08]">
                    <span className="text-xs font-bold text-white">
                      {t.avatar}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
