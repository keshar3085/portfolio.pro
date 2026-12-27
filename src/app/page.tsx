"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, Code2, Cpu, Database, ExternalLink, Link2, Mail, Monitor, Phone, Terminal, Trophy, Wrench, Menu, X, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { portfolioData } from "@/data/portfolio";
import PortfolioAssistant from "@/components/portfolio-assistant";

const navItems = ["About", "Skills", "Experience", "Work", "CampusGPT", "AI Resume Screening", "Achievements", "Contact"];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

function sectionId(label: string) {
  return label.toLowerCase().replace(/\s+/g, "-");
}

function getUsername(url?: string) {
  if (!url) return "";
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

export default function Home() {
  const [t, setT] = useState("");
  const [activeSection, setActiveSection] = useState("top");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
  const [projectImageIndexes, setProjectImageIndexes] = useState<Record<string, number>>({});

  useEffect(() => {
    setT(Date.now().toString());

    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const sections = document.querySelectorAll(".section-anchor");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const data = portfolioData;
  const githubUser = getUsername(data.codingProfiles.github) || "keshar3085";

  const stats = [
    { title: "Projects", value: data.projects.length },
    { title: "Experience", value: data.experience.length },
    { title: "Certifications", value: data.certifications.length },
    { title: "Achievements", value: data.achievements.length },
  ];

  const contactItems = [
    data.email
      ? { label: "Email", value: data.email, href: `mailto:${data.email}`, icon: <Mail className="h-4 w-4" /> }
      : null,
    data.phone
      ? { label: "Phone", value: data.phone, href: `tel:${data.phone}`, icon: <Phone className="h-4 w-4" /> }
      : null,
    data.codingProfiles.github
      ? { label: "GitHub", value: data.codingProfiles.github, href: data.codingProfiles.github, icon: <Link2 className="h-4 w-4" /> }
      : null,
    data.codingProfiles.linkedin
      ? { label: "LinkedIn", value: data.codingProfiles.linkedin, href: data.codingProfiles.linkedin, icon: <Link2 className="h-4 w-4" /> }
      : null,
    data.codingProfiles.leetcode
      ? { label: "LeetCode", value: data.codingProfiles.leetcode, href: data.codingProfiles.leetcode, icon: <Code2 className="h-4 w-4" /> }
      : null,
  ].filter(Boolean) as Array<{ label: string; value: string; href: string; icon: React.ReactNode }>;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#30363d]/70 bg-[#0d1117]/85 backdrop-blur-xl">
  <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-8">

    {/* Logo / Name */}
    <a
      href="#top"
      className="group flex items-center gap-3"
    >
      {data.profileImage ? (
        <Image
          src={data.profileImage}
          alt={data.name || "Profile"}
          width={34}
          height={34}
          className="h-8 w-8 rounded-full border border-[#30363d] object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#30363d] bg-[#161b22] font-mono text-[10px] font-semibold text-[#e6edf3]">
          {initials(data.name || "KS")}
        </div>
      )}

      <div className="hidden sm:block">
        <p className="font-mono text-sm font-semibold text-[#e6edf3]">
          {data.name || "Keshar Sahu"}
        </p>
        <p className="text-[10px] text-[#8b949e]">
          Bhilai, Chhattisgarh
        </p>
      </div>
    </a>

    {/* Navigation */}
    <div className="flex items-center gap-5">

      <ul className="hidden items-center gap-6 text-sm md:flex">
        {navItems
          .filter((item) => item !== "Coding Dashboard")
          .map((item) => {
            const id = sectionId(item);
            const isActive = activeSection === id;

            return (
              <li key={item} className="relative py-2">
                <a
                  href={`#${id}`}
                  className={`transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-[#e6edf3]"
                      : "text-[#8b949e] hover:text-[#e6edf3]"
                  }`}
                >
                  {item}
                </a>

                {isActive && (
                  <motion.div
                    layoutId="activeTabUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[#58a6ff]"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
              </li>
            );
          })}
      </ul>

      {/* Resume button */}
      <a
        href={data.resumeUrl || "#"}
        target="_blank"
        rel="noreferrer"
        className="hidden rounded-lg border border-[#30363d] bg-[#161b22] px-4 py-2 text-xs font-medium text-[#e6edf3] transition-all duration-200 hover:border-[#58a6ff]/60 hover:bg-[#21262d] sm:inline-flex"
      >
        Resume ↗
      </a>

      <button
        type="button"
        aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMobileMenuOpen((open) => !open)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#30363d] bg-[#161b22] text-[#e6edf3] transition-colors hover:border-[#58a6ff]/60 md:hidden"
      >
        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

    </div>
  </nav>

  {mobileMenuOpen && (
    <div id="mobile-navigation" className="border-t border-[#30363d] bg-[#0d1117] px-4 py-3 md:hidden">
      <ul className="mx-auto grid max-w-6xl gap-1">
        {navItems.map((item) => {
          const id = sectionId(item);
          return (
            <li key={item}>
              <a
                href={`#${id}`}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={activeSection === id ? "location" : undefined}
                className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                  activeSection === id
                    ? "bg-[#161b22] font-medium text-[#e6edf3]"
                    : "text-[#9da7b3] hover:bg-[#161b22] hover:text-[#e6edf3]"
                }`}
              >
                {item}
              </a>
            </li>
          );
        })}
        <li className="pt-1">
          <a
            href={data.resumeUrl || "#"}
            target="_blank"
            rel="noreferrer"
            className="block rounded-lg border border-[#30363d] px-3 py-2.5 text-sm font-medium text-[#e6edf3] hover:border-[#58a6ff]/60"
          >
            Resume ↗
          </a>
        </li>
      </ul>
    </div>
  )}
</header>
      <main className="portfolio-main mx-auto w-full max-w-7xl px-4 pb-24 pt-8 sm:px-8 lg:pt-12">
<motion.section
  id="top"
  initial="hidden"
  animate="show"
  variants={container}
  className="portfolio-hero section-anchor relative mt-6 overflow-hidden rounded-[2rem] border border-[#30363d] bg-gradient-to-br from-[#151f2c] via-[#0d1117] to-[#111923] p-6 shadow-2xl sm:mt-8 sm:p-10 lg:p-12"
>
  {/* Subtle background glow */}
  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#58a6ff]/10 blur-3xl" />
  <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#58a6ff]/5 blur-3xl" />

  <div className="relative grid items-center gap-10 lg:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.15fr)]">

    {/* PROFILE PHOTO — LEFT COLUMN */}
    <motion.div
      variants={fadeUp}
      className="relative order-1 flex items-center justify-center py-6 lg:col-start-1 lg:row-start-1 lg:py-0"
    >
      {data.profileImage ? (
        <div className="rounded-full">
          <Image
            src={data.profileImage}
            alt={data.name || "Profile"}
            width={420}
            height={420}
            priority
            className="h-72 w-72 rounded-full object-cover object-[center_35%] transition-transform duration-500 hover:scale-[1.03] sm:h-80 sm:w-80 lg:h-[22rem] lg:w-[22rem]"
          />
        </div>
      ) : (
        <div className="flex h-72 w-72 items-center justify-center rounded-full bg-[#0d1117] font-mono text-5xl font-semibold text-[#e6edf3]">
          {initials(data.name || "KS")}
        </div>
      )}
    </motion.div>

    {/* INTRODUCTION AND DESCRIPTION — RIGHT COLUMN */}
    <motion.div variants={fadeUp} className="order-2 space-y-6 lg:col-start-2 lg:row-start-1">

      <div className="inline-flex items-center gap-2 rounded-full border border-[#30363d] bg-[#0d1117] px-3 py-1.5">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        <span className="font-mono text-xs text-[#9da7b3]">
          Open to opportunities
        </span>
      </div>

      <div className="space-y-3">
        <motion.p variants={fadeUp} className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#58a6ff]">
          CSE (Data Science) Student
        </motion.p>

        <motion.h1 variants={fadeUp} className="font-mono text-4xl font-bold tracking-tight text-[#e6edf3] sm:text-5xl lg:text-6xl">
          {data.name || "Keshar Sahu"}
          <span className="mt-2 block h-1.5 w-20 rounded-full bg-gradient-to-r from-[#58a6ff] to-[#2f81f7]" />
        </motion.h1>

        <p className="max-w-2xl text-lg font-medium leading-relaxed text-[#c9d1d9] sm:text-xl">
          Python <span className="text-[#58a6ff]">·</span> AI/ML <span className="text-[#58a6ff]">·</span> Generative AI
        </p>
      </div>

      <p className="max-w-2xl border-l-2 border-[#58a6ff]/60 pl-4 text-sm leading-7 text-[#9da7b3] sm:text-base">
        {data.intro}
      </p>

      {/* BUTTONS */}
      <div className="flex flex-wrap gap-3 pt-2">

        <a href="#work">
          <Button size="lg" className="gap-2">
            View Projects
          </Button>
        </a>

        <a
          href={data.resumeUrl || "#"}
          target="_blank"
          rel="noreferrer"
        >
          <Button size="lg" variant="ghost" className="border border-[#30363d]">
            Download Resume
          </Button>
        </a>

      </div>

      {/* SOCIAL LINKS */}
      <div className="flex flex-wrap items-center gap-5 pt-1 text-sm">

        {data.codingProfiles.github && (
          <a
            href={data.codingProfiles.github}
            target="_blank"
            rel="noreferrer"
            className="text-[#9da7b3] transition-colors hover:text-[#e6edf3]"
          >
            GitHub ↗
          </a>
        )}

        {data.codingProfiles.linkedin && (
          <a
            href={data.codingProfiles.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-[#9da7b3] transition-colors hover:text-[#e6edf3]"
          >
            LinkedIn ↗
          </a>
        )}

        {data.codingProfiles.leetcode && (
          <a
            href={data.codingProfiles.leetcode}
            target="_blank"
            rel="noreferrer"
            className="text-[#9da7b3] transition-colors hover:text-[#e6edf3]"
          >
            LeetCode ↗
          </a>
        )}

      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 gap-3 pt-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.title}
            className="rounded-xl border border-[#30363d] bg-[#0d1117]/80 px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#58a6ff]/50"
          >
            <p className="font-mono text-2xl font-semibold text-[#e6edf3]">
              {s.value}
            </p>

            <p className="mt-1 text-xs text-[#8b949e]">
              {s.title}
            </p>
          </div>
        ))}
      </div>

    </motion.div>

  </div>
</motion.section>

        
             
               

        <Section id="about" title="About">
  <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">

    {/* About Card */}
    <Card className="group relative overflow-hidden p-7">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#58a6ff]/5 blur-2xl transition-all duration-500 group-hover:bg-[#58a6ff]/10" />

      <div className="relative">
        <div className="mb-5 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#30363d] bg-[#0d1117] font-mono text-sm text-[#58a6ff]">
            KS
          </span>

          <div>
            <p className="text-sm font-semibold text-[#e6edf3]">
              A little introduction
            </p>
            <p className="text-xs text-[#8b949e]">
              Curious mind • Creative builder • Lifelong learner
            </p>
          </div>
        </div>

        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-[#e6edf3] sm:text-3xl">
          Hello, I’m <span className="text-[#58a6ff]">Keshar!</span>
        </h3>
        <p className="max-w-2xl text-sm leading-8 text-[#b1bac4] sm:text-base">
          {data.about}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Python", "Machine Learning", "Deep Learning", "Generative AI", "Problem Solving"].map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#30363d] bg-[#0d1117] px-3 py-1.5 text-xs text-[#9da7b3] transition-colors hover:border-[#58a6ff]/50 hover:text-[#e6edf3]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </Card>

    {/* Education Card */}
    {data.education.length > 0 && (
      <Card className="p-7">
        <div className="mb-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#58a6ff]">
            Education
          </p>

          <h3 className="mt-2 text-xl font-semibold text-[#e6edf3]">
            Academic Background
          </h3>
        </div>

        <div className="space-y-6">
          {data.education.map((item, index) => (
            <div
              key={`${item.institution}-${item.degree}`}
              className="relative border-l border-[#30363d] pl-5"
            >
              <span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full border-2 border-[#58a6ff] bg-[#0d1117]" />

              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <p className="font-semibold leading-6 text-[#e6edf3]">
                    {item.degree}
                  </p>

                  <p className="mt-1 text-sm text-[#9da7b3]">
                    {item.institution}
                  </p>
                </div>

                <span className="shrink-0 font-mono text-xs text-[#8b949e]">
                  {item.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    )}

  </div>
</Section>

        <Section id="skills" title="Tech Stack">
          <div className="relative mb-8 overflow-hidden rounded-3xl border border-[#30363d] bg-[#0f1722] px-6 py-8 sm:px-9 sm:py-10">
            <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-[#388bfd]/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 h-32 w-64 rounded-full bg-indigo-500/[0.06] blur-3xl" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <div className="mb-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#58a6ff]">
                  <span className="h-px w-7 bg-[#58a6ff]" /> Technologies & tools
                </div>
                <h3 className="text-3xl font-semibold tracking-tight text-[#f0f6fc] sm:text-4xl">My technical <span className="text-[#58a6ff]">stack.</span></h3>
                <p className="mt-3 text-sm leading-7 text-[#9da7b3]">A selection of technologies I’ve used and explored across software development, data science and AI projects.</p>
              </div>
              <div className="flex items-center gap-3 border-l-2 border-[#58a6ff]/70 pl-4">
                <span className="font-mono text-3xl font-semibold tracking-tight text-[#e6edf3]">{String(data.skills.reduce((total, group) => total + group.skills.length, 0)).padStart(2, "0")}</span>
                <span className="max-w-[76px] text-[10px] font-medium uppercase leading-4 tracking-[0.14em] text-[#8b949e]">Technologies in my toolkit</span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {data.skills.map((group, index) => (
              <div key={group.title} className="group relative overflow-hidden rounded-2xl border border-[#30363d] bg-[#111820] p-5 sm:p-6 transition-all duration-300 hover:border-[#45658a] hover:bg-[#131d28]">
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#58a6ff]/70 via-[#58a6ff]/10 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#304052] bg-[#172536] text-[#79b8ff]">
                    {group.title === "Languages" ? <Code2 className="h-[18px] w-[18px]" /> :
                     group.title === "Frontend" ? <Monitor className="h-[18px] w-[18px]" /> :
                     group.title === "Backend" ? <Terminal className="h-[18px] w-[18px]" /> :
                     group.title === "Databases" ? <Database className="h-[18px] w-[18px]" /> :
                     group.title === "Tools" ? <Wrench className="h-[18px] w-[18px]" /> :
                     <Cpu className="h-[18px] w-[18px]" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold tracking-wide text-[#e6edf3]">{group.title}</h4>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#687482]">0{index + 1} / 0{data.skills.length}</p>
                  </div>
                  <span className="font-mono text-[11px] text-[#718096]">{String(group.skills.length).padStart(2, "0")}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="inline-flex items-center rounded-md border border-[#344150] bg-[#0c131c] px-3 py-2 text-[11px] font-medium tracking-wide text-[#c6d0dc] transition-all duration-200 hover:border-[#58a6ff]/60 hover:bg-[#17283b] hover:text-white">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="space-y-4">
            {data.experience.map((item) => (
              <Card key={`${item.company}-${item.role}`} className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-lg font-semibold text-[#e6edf3]">{item.role}</p>
                    <p className="text-sm text-[#9da7b3]">{item.company}</p>
                  </div>
                  <p className="font-mono text-xs text-[#58a6ff]">{item.duration}</p>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-[#c9d1d9]">
                  {item.responsibilities.map((line) => (
                    <li key={line}>- {line}</li>
                  ))}
                  {(item.achievements ?? []).map((line) => (
                    <li key={line}>- {line}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="work" title="Work">
          <div className="space-y-5">
            {data.projects.map((project, index) => (
              <Card
                key={project.title}
                className="group overflow-hidden border-[#30363d] bg-[#161b22] p-0 transition-all duration-300 hover:-translate-y-1 hover:border-[#58a6ff]/50 hover:shadow-xl hover:shadow-black/20"
              >
                <div className="grid gap-0 md:grid-cols-[0.85fr_1.15fr]">
                  <div className="relative flex min-h-56 flex-col overflow-hidden border-b border-[#30363d] bg-[#0d1117] md:min-h-full md:border-b-0 md:border-r">
                    <div className="relative min-h-56 flex-1 overflow-hidden">
                      {project.images?.length ? (
                        <div className="relative flex min-h-56 flex-1 flex-col bg-[#080d14] p-3">
                          <button
                            type="button"
                            onClick={() => setSelectedImage({ src: project.images![projectImageIndexes[project.title] ?? 0], alt: `${project.title} screenshot` })}
                            aria-label={`Expand ${project.title} screenshot`}
                            className="group/preview relative min-h-56 flex-1 overflow-hidden rounded-xl border border-[#30363d] bg-[#111820] text-left"
                          >
                            <Image
                              src={project.images[projectImageIndexes[project.title] ?? 0]}
                              alt={`${project.title} screenshot ${(projectImageIndexes[project.title] ?? 0) + 1}`}
                              fill
                              priority={index === 0}
                              sizes="(max-width: 768px) 100vw, 45vw"
                              className="object-contain p-1 transition-transform duration-300 group-hover/preview:scale-[1.02]"
                            />
                            <span className="absolute bottom-3 right-3 rounded-md border border-white/15 bg-black/65 px-2.5 py-1 text-[10px] text-white">Click to enlarge</span>
                          </button>
                          <div className="mt-3 flex items-center justify-between gap-3">
                            <button type="button" onClick={() => setProjectImageIndexes(current => ({ ...current, [project.title]: ((current[project.title] ?? 0) - 1 + project.images!.length) % project.images!.length }))} aria-label="Previous screenshot" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#30363d] bg-[#161b22] text-[#c9d1d9] transition hover:border-[#58a6ff] hover:text-white"><ChevronLeft className="h-4 w-4" /></button>
                            <div className="flex items-center gap-2">
                              {project.images.map((src, imageIndex) => <button key={src} type="button" onClick={() => setProjectImageIndexes(current => ({ ...current, [project.title]: imageIndex }))} aria-label={`Show screenshot ${imageIndex + 1}`} className={`h-1.5 rounded-full transition-all ${(projectImageIndexes[project.title] ?? 0) === imageIndex ? "w-6 bg-[#58a6ff]" : "w-1.5 bg-[#526171] hover:bg-[#9da7b3]"}`} />)}
                            </div>
                            <span className="font-mono text-[10px] text-[#8b949e]">{(projectImageIndexes[project.title] ?? 0) + 1} / {project.images.length}</span>
                            <button type="button" onClick={() => setProjectImageIndexes(current => ({ ...current, [project.title]: ((current[project.title] ?? 0) + 1) % project.images!.length }))} aria-label="Next screenshot" className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#30363d] bg-[#161b22] text-[#c9d1d9] transition hover:border-[#58a6ff] hover:text-white"><ChevronRight className="h-4 w-4" /></button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex h-full min-h-56 flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#161b22] to-[#0d1117] text-[#8b949e]">
                          <Code2 className="h-9 w-9 text-[#58a6ff]/70" />
                          <span className="font-mono text-xs uppercase tracking-[0.18em]">Project {String(index + 1).padStart(2, "0")}</span>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1117]/35 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-md border border-[#30363d] bg-[#0d1117]/90 px-2.5 py-1 font-mono text-[10px] tracking-wider text-[#c9d1d9]">
                        {project.title === "Cybersail Log Analysis Dashboard" ? "CYBERSAIL" : project.title === "Smart Inventory Management System" ? "SMART INVENTORY" : project.title === "Satellite Image Super Resolution" ? "SATELLITE SRGAN" : project.title.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs uppercase tracking-[0.15em] text-[#58a6ff]">
                        {index === 0 ? "Featured Project" : "Selected Project"}
                      </p>
                      {project.live && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          Live demo
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold leading-snug text-[#e6edf3] transition-colors group-hover:text-white sm:text-2xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[#b1bac4]">{project.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#30363d] bg-[#0d1117] px-2.5 py-1.5 text-[11px] font-medium text-[#9da7b3] transition-colors group-hover:border-[#3d4652]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2 border-t border-[#30363d] pt-4">
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source code on GitHub`}>
                          <Button variant="ghost" className="gap-2 border border-[#30363d] hover:border-[#58a6ff]/60 hover:bg-[#21262d]">
                            <Link2 className="h-4 w-4" /> Source Code
                          </Button>
                        </a>
                      )}
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live demo`}>
                          <Button className="gap-2">
                            <ExternalLink className="h-4 w-4" /> Live Demo
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Section>

      <Section id="campusgpt" title="CampusGPT">
        <Card className="overflow-hidden border-[#30363d] bg-[#111820] p-0">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex min-h-64 flex-col justify-between overflow-hidden border-b border-[#30363d] bg-gradient-to-br from-[#14263a] via-[#0d1724] to-[#0d1117] p-7 lg:border-b-0 lg:border-r">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#58a6ff]/10 blur-3xl" />
              <div className="relative flex items-center gap-3"><span className="rounded-xl border border-[#38516c] bg-[#17283b] p-3 text-[#79b8ff]"><Sparkles className="h-6 w-6" /></span><span className="font-mono text-xs uppercase tracking-[0.18em] text-[#79b8ff]">AI-powered campus assistant</span></div>
              <div className="relative mt-10"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#718096]">Project spotlight</p><h3 className="mt-2 text-3xl font-semibold text-[#e6edf3]">Campus<span className="text-[#58a6ff]">GPT</span></h3><p className="mt-2 text-sm leading-6 text-[#9da7b3]">Ask questions. Retrieve answers. Explore campus documents.</p></div>
              <span className="relative mt-8 w-fit rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-[10px] font-medium text-amber-300">In progress</span>
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#58a6ff]">Retrieval-Augmented Generation</p>
              <h3 className="mt-3 text-2xl font-semibold text-[#e6edf3]">A document-aware campus chatbot</h3>
              <p className="mt-3 text-sm leading-7 text-[#b1bac4]">Building a chatbot that can answer campus-related questions using uploaded documents and retrieval-augmented generation. The pipeline brings together document processing, semantic search and an LLM response layer.</p>
              <div className="mt-5 flex flex-wrap gap-2">{["Python","Streamlit","Groq / Llama","LangChain","FAISS","Sentence Transformers","PyMuPDF","Tesseract OCR","RAG"].map(x=><span key={x} className="rounded-md border border-[#30363d] bg-[#0d1117] px-2.5 py-1.5 text-[11px] text-[#c9d1d9]">{x}</span>)}</div>
              <p className="mt-auto border-t border-[#30363d] pt-5 text-xs leading-6 text-[#8290a0]">Currently being developed — features and implementation are still evolving.</p>
            </div>
          </div>
        </Card>
      </Section>

      <Section id="ai-resume-screening" title="AI Resume Screening">
        <Card className="overflow-hidden border-[#30363d] bg-[#111820] p-0">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative flex min-h-64 flex-col justify-between overflow-hidden border-b border-[#30363d] bg-gradient-to-br from-[#202039] via-[#15172a] to-[#0d1117] p-7 lg:border-b-0 lg:border-r">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-400/10 blur-3xl" />
              <div className="relative flex items-center gap-3"><span className="rounded-xl border border-violet-300/20 bg-violet-300/10 p-3 text-violet-200"><Briefcase className="h-6 w-6" /></span><span className="font-mono text-xs uppercase tracking-[0.18em] text-violet-200">Intelligent recruitment concept</span></div>
              <div className="relative mt-10"><p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#718096]">Upcoming project</p><h3 className="mt-2 text-3xl font-semibold text-[#e6edf3]">AI Resume <span className="text-violet-300">Screening</span></h3><p className="mt-2 text-sm leading-6 text-[#9da7b3]">Exploring smarter resume understanding with NLP.</p></div>
              <span className="relative mt-8 w-fit rounded-full border border-violet-300/20 bg-violet-300/10 px-3 py-1.5 text-[10px] font-medium text-violet-200">Planned · BERT</span>
            </div>
            <div className="flex flex-col p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-violet-300">NLP · Transformers</p>
              <h3 className="mt-3 text-2xl font-semibold text-[#e6edf3]">Resume understanding and candidate matching</h3>
              <p className="mt-3 text-sm leading-7 text-[#b1bac4]">An upcoming project idea to explore how BERT-based language understanding can help analyse resume content and compare it with role requirements. The implementation is planned, not yet completed.</p>
              <div className="mt-5 flex flex-wrap gap-2">{["Python","BERT","Transformers","Hugging Face","NLP","Text Classification"].map(x=><span key={x} className="rounded-md border border-[#30363d] bg-[#0d1117] px-2.5 py-1.5 text-[11px] text-[#c9d1d9]">{x}</span>)}</div>
              <p className="mt-auto border-t border-[#30363d] pt-5 text-xs leading-6 text-[#8290a0]">Planned concept — BERT and Transformers are currently in the learning stage.</p>
            </div>
          </div>
        </Card>
      </Section>

      <Section id="coding-dashboard" title="Coding Dashboard">
        <div className="space-y-4">
          <Card className="bg-[#0d1117] border border-[#30363d] p-4 sm:p-5 rounded-xl overflow-hidden shadow-none">
            <div className="w-full overflow-x-auto overflow-y-hidden bg-transparent scrollbar-thin">
              <div className="min-w-[780px]">
                <Image
                  src={`/api/github-contributions/chart?username=${githubUser}&t=${t}`}
                  alt="GitHub contribution heatmap"
                  width={795}
                  height={112}
                  unoptimized
                  className="w-full h-auto"
                />
              </div>
            </div>
            
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#30363d] pt-3 text-xs text-[#8b949e]">
              <a 
                href="https://docs.github.com/en/github/setting-up-and-managing-your-github-profile/managing-contribution-graphs-on-your-profile/why-are-my-contributions-not-showing-on-my-profile"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#58a6ff]"
              >
                Learn how we count contributions
              </a>
              <div className="flex items-center gap-1.5 font-mono text-[10px]">
                <span>Less</span>
                <span className="h-2.5 w-2.5 rounded-sm bg-[#161b22]" />
                <span className="h-2.5 w-2.5 rounded-sm bg-[#0e4429]" />
                <span className="h-2.5 w-2.5 rounded-sm bg-[#006d32]" />
                <span className="h-2.5 w-2.5 rounded-sm bg-[#26a641]" />
                <span className="h-2.5 w-2.5 rounded-sm bg-[#39d353]" />
                <span>More</span>
              </div>
            </div>
          </Card>
        </div>
      </Section>

        <Section id="achievements" title="Achievements">
          <Card className="overflow-hidden p-0">
            <div className="grid md:grid-cols-4">
              <MetricRailItem
                icon={<Code2 className="h-4 w-4" />}
                title="Problems Solved"
                value={data.achievements.filter((a) => /problem|leetcode/i.test(a)).length}
              />
              <MetricRailItem icon={<Briefcase className="h-4 w-4" />} title="Projects Completed" value={data.projects.length} />
              <MetricRailItem icon={<Trophy className="h-4 w-4" />} title="Internship/Work" value={data.experience.length} />
              <MetricRailItem icon={<Trophy className="h-4 w-4" />} title="Certifications" value={data.certifications.length} noBorder />
            </div>
          </Card>
          {data.achievements.length > 0 && (
            <div className="mt-4 grid overflow-hidden rounded-xl border border-[#30363d] md:grid-cols-2">
              {data.achievements.map((item, index) => (
                <div
                  key={item}
                  className="border-t border-[#30363d] bg-[#161b22] px-4 py-3 text-sm text-[#c9d1d9] first:border-t-0 md:[&:nth-child(2)]:border-t-0 md:[&:nth-child(even)]:border-l"
                >
                  <span className="mr-2 font-mono text-xs text-[#58a6ff]">{String(index + 1).padStart(2, "0")}</span>
                  {item}
                </div>
              ))}
            </div>
          )}
        </Section>

        <Section id="contact" title="Contact">
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Card className="overflow-hidden p-0">
              <div className="border-b border-[#30363d] px-5 py-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#58a6ff]">Reach Out</p>
                <p className="mt-1 text-sm text-[#9da7b3]">Best way to reach me for roles and collaborations.</p>
              </div>
              <div className="divide-y divide-[#30363d]">
                {contactItems.map((entry) => (
                  <a
                    key={entry.label}
                    href={entry.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between px-5 py-4 transition-colors hover:bg-[#0d1117]"
                  >
                    <span className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                      <span className="text-[#58a6ff]">{entry.icon}</span>
                      {entry.label}
                    </span>
                    <span className="max-w-[60%] truncate text-sm text-[#9da7b3]">{entry.value}</span>
                  </a>
                ))}
              </div>
            </Card>

            <Card className="flex h-full flex-col justify-between p-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#58a6ff]">Current Status</p>
                <p className="mt-3 text-lg text-[#e6edf3]">Open to full-time roles and impactful freelance builds.</p>
                <p className="mt-2 text-sm leading-6 text-[#9da7b3]">
                  If the project needs fast execution with clean engineering, I am available to discuss scope and timelines.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {data.email && (
                  <a href={`mailto:${data.email}`}>
                    <Button>Email Me</Button>
                  </a>
                )}
                <a href={data.resumeUrl || "#"}>
                  <Button variant="ghost">Resume</Button>
                </a>
              </div>
            </Card>
          </div>
        </Section>
      </main>

      <PortfolioAssistant />

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot preview"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-[#161b22] px-3 py-2 text-sm text-white transition hover:bg-[#30363d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58a6ff]"
          >
            Close ✕
          </button>
          <div className="relative max-h-[88vh] w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              width={1600}
              height={1200}
              className="mx-auto max-h-[88vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <motion.section id={id} className="portfolio-section section-anchor mt-20" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={container}>
      <motion.div variants={fadeUp} className="portfolio-section-heading mb-7 font-mono text-xs uppercase tracking-[0.2em] text-[#58a6ff]">
        {title}
      </motion.div>
      <motion.div variants={fadeUp}>{children}</motion.div>
    </motion.section>
  );
}

function MetricRailItem({
  icon,
  title,
  value,
  noBorder,
}: {
  icon: React.ReactNode;
  title: string;
  value: number;
  noBorder?: boolean;
}) {
  return (
    <div className={`bg-[#161b22] px-4 py-5 md:px-5 ${noBorder ? "" : "border-b border-[#30363d] md:border-b-0 md:border-r"}`}>
      <div className="mb-2 inline-flex rounded-md border border-[#30363d] bg-[#0d1117] p-2 text-[#58a6ff]">{icon}</div>
      <p className="font-mono text-2xl text-[#e6edf3]">{value}</p>
      <p className="text-sm text-[#9da7b3]">{title}</p>
    </div>
  );
}
