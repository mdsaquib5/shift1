"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface SubMenuItem {
  label: string;
  href: string;
  description: string;
}

interface MenuItem {
  label: string;
  href: string;
  submenu?: SubMenuItem[];
}

const menuItems: MenuItem[] = [
  {
    label: "Courses",
    href: "/courses",
    submenu: [
      {
        label: "DevOps Bootcamp",
        href: "/courses/devops-bootcamp",
        description: "Complete DevOps training from zero to hero",
      },
      {
        label: "CI/CD Mastery",
        href: "/courses/cicd-mastery",
        description: "Master Jenkins, GitHub Actions & GitLab CI",
      },
      {
        label: "Cloud Infrastructure",
        href: "/courses/cloud-infrastructure",
        description: "AWS, Azure & GCP hands-on training",
      },
      {
        label: "Kubernetes & Docker",
        href: "/courses/kubernetes-docker",
        description: "Container orchestration at scale",
      },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    submenu: [
      {
        label: "Career Path",
        href: "/programs/career-path",
        description: "Structured learning paths for career growth",
      },
      {
        label: "Certification Prep",
        href: "/programs/certification-prep",
        description: "Prepare for AWS, CKA, Terraform & more",
      },
      {
        label: "Enterprise Training",
        href: "/programs/enterprise",
        description: "Custom training solutions for teams",
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    submenu: [
      {
        label: "Blog",
        href: "/resources/blog",
        description: "Latest articles on DevOps best practices",
      },
      {
        label: "Community",
        href: "/resources/community",
        description: "Join our community of DevOps engineers",
      },
      {
        label: "Webinars",
        href: "/resources/webinars",
        description: "Live & recorded expert sessions",
      },
    ],
  },
  {
    label: "Pricing",
    href: "/pricing",
  },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [mobileActiveSubmenu, setMobileActiveSubmenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveSubmenu(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
    }, 150);
  };

  const toggleMobileSubmenu = (label: string) => {
    setMobileActiveSubmenu(mobileActiveSubmenu === label ? null : label);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? "bg-gray-950/80 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-lg leading-tight tracking-tight">
                Shifttotech
              </span>
              <span className="text-[10px] text-primary-300/70 uppercase tracking-[0.2em] leading-none font-medium">
                Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.submenu && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href={item.href}
                  className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-1.5 ${
                    activeSubmenu === item.label
                      ? "text-white bg-white/[0.08]"
                      : "text-gray-300 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  {item.label}
                  {item.submenu && (
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-300 ${
                        activeSubmenu === item.label ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </Link>

                {/* Desktop Submenu */}
                {item.submenu && (
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-300 ${
                      activeSubmenu === item.label
                        ? "opacity-100 translate-y-0 visible"
                        : "opacity-0 -translate-y-2 invisible"
                    }`}
                  >
                    <div className="bg-gray-950/95 backdrop-blur-xl border border-white/[0.08] rounded-xl shadow-2xl shadow-black/40 p-2 min-w-[280px]">
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-gray-950/95 border-l border-t border-white/[0.08] rotate-45" />
                      {item.submenu.map((subItem, idx) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className="group/item flex flex-col gap-0.5 px-4 py-3 rounded-lg transition-all duration-300 hover:bg-white/[0.06]"
                          style={{
                            transitionDelay: activeSubmenu === item.label ? `${idx * 50}ms` : "0ms",
                          }}
                        >
                          <span className="text-sm font-medium text-white group-hover/item:text-primary-300 transition-colors duration-300">
                            {subItem.label}
                          </span>
                          <span className="text-xs text-gray-500 group-hover/item:text-gray-400 transition-colors duration-300">
                            {subItem.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/get-started"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white text-sm font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25 hover:-translate-y-0.5 active:translate-y-0"
            >
              Start Learning
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5"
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

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors duration-300 rounded-lg hover:bg-white/[0.06]"
              aria-label="Toggle menu"
            >
              <div className="w-5 h-5 relative flex flex-col justify-center items-center">
                <span
                  className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                    mobileMenuOpen
                      ? "rotate-45 absolute"
                      : "-translate-y-1.5"
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                    mobileMenuOpen ? "opacity-0 scale-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block w-5 h-0.5 bg-current transition-all duration-300 ${
                    mobileMenuOpen
                      ? "-rotate-45 absolute"
                      : "translate-y-1.5"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-500 ease-out overflow-hidden ${
          mobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-gray-950/95 backdrop-blur-xl border-t border-white/[0.06] px-4 py-4 space-y-1">
          {menuItems.map((item) => (
            <div key={item.label}>
              {item.submenu ? (
                <>
                  <button
                    onClick={() => toggleMobileSubmenu(item.label)}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/[0.05] rounded-lg transition-all duration-300"
                  >
                    {item.label}
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${
                        mobileActiveSubmenu === item.label ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-400 ease-out ${
                      mobileActiveSubmenu === item.label
                        ? "max-h-96 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pl-4 py-1 space-y-0.5">
                      {item.submenu.map((subItem) => (
                        <Link
                          key={subItem.label}
                          href={subItem.href}
                          className="flex flex-col gap-0.5 px-4 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/[0.05] transition-all duration-300"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <span className="text-sm font-medium">
                            {subItem.label}
                          </span>
                          <span className="text-xs text-gray-600">
                            {subItem.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  className="block px-4 py-3 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/[0.05] rounded-lg transition-all duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}

          <div className="pt-3 px-4">
            <Link
              href="/get-started"
              className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white text-sm font-semibold rounded-lg transition-all duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Start Learning
              <svg
                className="w-4 h-4"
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
      </div>
    </header>
  );
}
