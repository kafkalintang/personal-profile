"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Code2,
  GraduationCap,
  Layers3,
  MapPin,
  Sparkles,
  Headphones,
  Wrench,
  Presentation,
  Globe,
  ShieldCheck,
  Layout,
} from "lucide-react";

const experiences = [
  {
    number: "01",
    role: "IT Intern / Software Developer",
    organization: "Centre for Quality Assurance and Learning Development (P4M)",
    type: "Internship",
    period: "September 2026 — Present",
    location: "Politeknik Negeri Batam",
    description:
      "Contributing to the development of digital solutions and internal systems while gaining hands-on experience in software development, system implementation, collaboration, and problem-solving.",
    contributions: [
      "Contribute to the development and improvement of web-based applications.",
      "Work with frontend and backend technologies during application development.",
      "Participate in system discussions, feedback sessions, and development revisions.",
      "Learn to translate operational needs into practical digital solutions.",
    ],
    tags: ["Software Development", "Web Development", "Team Collaboration"],
    icon: Code2,
  },
  {
    number: "02",
    role: "Quality Assurance & Web Developer",
    organization: "Batam Campus Expo (BCE) — IT Division",
    type: "Event Committee",
    period: "Nov 2026 — Feb 2027",
    location: "Meisterstadt Pollux Habibie Batam",
    description:
      "Serving as part of the IT Division for Batam Campus Expo, contributing to both quality assurance and web development to ensure the event's digital platforms run smoothly and reliably.",
    contributions: [
      "Assigned as a member of the Quality Assurance (QA) team, responsible for supporting software testing and identifying potential bugs.",
      "Developed the landing page for the BCE Closing Event.",
      "Collaborated with the team to support the development and quality assurance of BCE's digital platforms.",
    ],
    tags: ["Quality Assurance", "Web Development", "Testing", "Team Collaboration"],
    icon: ShieldCheck,
  },
  {
    number: "03",
    role: "Project Exhibitor / Participant",
    organization: "International PBL Expo 2026",
    type: "Exhibition & Competition",
    period: "August 31 — September 2, 2026",
    location: "Politeknik Negeri Batam",
    description:
      "Presented a web-based project at an international Project-Based Learning exhibition, showcasing technical work to a broader audience of academics, industry professionals, and fellow students from various institutions.",
    contributions: [
      "Presented a web-based project developed as part of the 4th-semester Project-Based Learning (PBL) program.",
      "Showcased the website's features and functionality to expo visitors and evaluators.",
      "Participated in the full series of International PBL Expo 2026 activities.",
      "Engaged with international participants and exchanged ideas on project-based learning outcomes.",
    ],
    tags: ["Project Exhibition", "Presentation", "International Event", "PBL"],
    icon: Presentation,
  },
  {
    number: "04",
    role: "Remote Administrative & Customer Support",
    organization: "PT MULYA PERKASA ANUGERAH",
    type: "Remote Work",
    period: "Nov 2025 — Present",
    location: "Remote",
    description:
      "Supporting the company's equipment rental operations remotely — handling customer inquiries, guiding customers through the rental process, and helping maintain the company's online presence and customer engagement.",
    contributions: [
      "Handle customer inquiries regarding equipment rental, including availability, specifications, and rental requirements.",
      "Assist customers throughout the rental process, from initial inquiries and equipment selection to coordination and follow-up.",
      "Communicate with prospective customers to identify their equipment needs and provide relevant rental information.",
      "Manage and maintain the company's Google Business Profile to support its online business presence and customer engagement.",
      "Support promotional activities to increase the company's online visibility and reach potential customers.",
    ],
    tags: ["Customer Support", "Administration", "Remote Work", "Communication"],
    icon: Headphones,
  },
  {
    number: "05",
    role: "Programming Division Member",
    organization: "Batam Linux User Group (BLUG)",
    type: "Student Organization",
    period: "Nov 2025 — Present",
    location: "Politeknik Negeri Batam",
    description:
      "Being part of a programming community that encourages technical development, collaborative learning, and exploration of programming concepts and technologies.",
    contributions: [
      "Explore programming and software development concepts.",
      "Develop technical knowledge through community activities.",
      "Participate in collaborative learning and knowledge sharing.",
    ],
    tags: ["Programming", "Community", "Learning"],
    icon: Code2,
  },
  {
    number: "06",
    role: "Student Member",
    organization:
      "ITERATI — The Institution of Engineering Technicians and Engineering Technologists",
    type: "Professional Organization",
    period: "2024 — Present",
    location: "International Student Engineer Community",
    description:
      "A student member of a professional engineering institution focused on engineering technicians and technologists, supporting technical development, professional growth, and connection within the engineering and technology community.",
    contributions: [
      "Engage with engineering and technology-oriented professional activities.",
      "Expand technical perspectives and professional knowledge.",
      "Build connections with fellow engineering and technology enthusiasts.",
    ],
    tags: ["Engineering", "Professional Organization", "Networking"],
    icon: Wrench,
  },
  {
    number: "07",
    role: "GDSC Member",
    organization: "Google for Developers Community",
    type: "Technology Community",
    period: "2024 — Present",
    location: "Student Developer Community",
    description:
      "Engaging with a student developer community focused on technology, software development, and continuous learning through developer-oriented activities.",
    contributions: [
      "Explore new technologies and developer tools.",
      "Stay connected with the developer community.",
      "Expand knowledge of software engineering and technology.",
    ],
    tags: ["Technology", "Developer Community", "Innovation"],
    icon: Layers3,
  },
];

const highlights = [
  {
    icon: BriefcaseBusiness,
    title: "Professional Experience",
    description:
      "Real-world exposure to software development and workplace collaboration.",
  },
  {
    icon: Code2,
    title: "Technical Growth",
    description:
      "Continuously exploring tools, technologies, and practical development.",
  },
  {
    icon: GraduationCap,
    title: "Community Learning",
    description:
      "Learning through organizations, developer communities, and shared experiences.",
  },
];

/* ========================================= */
/* ANIMATION VARIANTS                        */
/* ========================================= */
const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

/* Helper: highlight cards that should stand out */
const isHighlighted = (organization: string) =>
  organization === "International PBL Expo 2026" ||
  organization.startsWith("Batam Campus Expo");

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] overflow-hidden relative">
      {/* BACKGROUND DECORATION */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[500px] opacity-70 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 0%, #000 30%, transparent 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -right-20 h-[400px] w-[400px] rounded-full bg-sky-200/40 blur-3xl z-0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[40%] -left-32 h-[350px] w-[350px] rounded-full bg-indigo-200/30 blur-3xl z-0"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[20%] -right-24 h-[300px] w-[300px] rounded-full bg-emerald-200/20 blur-3xl z-0"
      />

      {/* HERO */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-12 pt-20 md:pt-28 pb-16 z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-3xl"
        >
          <motion.div
            variants={fadeUpItem}
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 mb-6 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-slate-200/60 shadow-sm"
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <BriefcaseBusiness size={15} className="text-slate-600" />
            </motion.span>
            <span className="text-slate-600">Experience & involvement</span>
          </motion.div>

          <motion.h1
            variants={fadeUpItem}
            className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] text-slate-950"
          >
            Where I&apos;ve
            <br />
            <span className="text-slate-400">been involved.</span>
          </motion.h1>

          <motion.p
            variants={fadeUpItem}
            className="mt-6 text-base md:text-lg text-slate-500 leading-8 max-w-2xl"
          >
            Experiences that have shaped how I learn, collaborate, build, and
            grow — from working on real-world projects to being part of
            technology communities.
          </motion.p>

          <motion.div variants={fadeUpItem} className="flex flex-wrap gap-3 mt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm text-slate-600 hover:border-slate-300 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Currently gaining experience
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm text-slate-600 hover:border-slate-300 transition-colors">
              <Code2 size={15} />
              Software & Technology
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm text-sm text-slate-600 hover:border-slate-300 transition-colors">
              <Globe size={15} />
              International Exposure
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* EXPERIENCE HIGHLIGHTS */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-12 pb-20 z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-3 gap-5"
        >
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeUpItem}
                whileHover={{ y: -6, boxShadow: "0 20px 40px rgba(0,0,0,0.06)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl p-7 transition-colors duration-300 hover:border-slate-300 hover:bg-white"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200/50"
                >
                  <Icon size={21} className="text-slate-700" />
                </motion.div>

                <h3 className="text-lg font-semibold tracking-tight mt-5 text-slate-900">
                  {item.title}
                </h3>

                <p className="text-sm text-slate-500 leading-7 mt-3">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* EXPERIENCE TIMELINE */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-12 pb-24 z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <motion.div variants={fadeUpItem}>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-400">
              My journey
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-950 mt-3">
              Experience timeline.
            </h2>
          </motion.div>

          <motion.p
            variants={fadeUpItem}
            className="text-sm text-slate-500 max-w-md leading-7"
          >
            A collection of professional experiences, communities, and
            activities that contribute to my personal and technical growth.
          </motion.p>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative">
          {/* TIMELINE LINE */}
          <div className="absolute left-[19px] md:left-[27px] top-5 bottom-5 w-[2px] bg-slate-200/60 rounded-full overflow-hidden">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              style={{ transformOrigin: "top" }}
              className="absolute inset-0 bg-gradient-to-b from-sky-400 via-indigo-400 to-transparent"
            />
          </div>

          <div className="space-y-12">
            {experiences.map((experience, index) => {
              const Icon = experience.icon;
              const highlighted = isHighlighted(experience.organization);

              return (
                <motion.article
                  key={experience.number}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1,
                    ease: [0.25, 0.1, 0.25, 1] as const,
                  }}
                  className="relative pl-14 md:pl-24 group"
                >
                  {/* TIMELINE ICON */}
                  <motion.div
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="absolute left-0 top-7 w-10 h-10 md:w-14 md:h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shadow-sm group-hover:border-sky-400 group-hover:shadow-md transition-all duration-300 z-10"
                  >
                    <Icon
                      size={20}
                      className="text-slate-700 md:w-[22px] md:h-[22px] group-hover:text-sky-500 transition-colors duration-300"
                    />
                    <span className="absolute inset-0 rounded-2xl border-2 border-sky-400/0 group-hover:border-sky-400/40 group-hover:animate-[ping_1.5s_ease-out_infinite]" />
                  </motion.div>

                  {/* CARD */}
                  <motion.div
                    whileHover={{
                      y: -4,
                      boxShadow: "0 24px 50px rgba(0,0,0,0.08)",
                    }}
                    transition={{ duration: 0.3 }}
                    className={`bg-white border rounded-3xl p-7 md:p-9 hover:border-slate-300 transition-colors duration-300 ${
                      highlighted
                        ? "border-sky-200/80 ring-1 ring-sky-100/60"
                        : "border-slate-200"
                    }`}
                  >
                    {/* TOP META */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border ${
                            highlighted
                              ? "bg-sky-50 text-sky-700 border-sky-200/60"
                              : "bg-slate-100 text-slate-700 border-slate-200/60"
                          }`}
                        >
                          {experience.type}
                        </span>
                        <span className="text-xs tracking-widest text-slate-300 font-bold">
                          {experience.number}
                        </span>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        <ArrowUpRight size={16} className="text-slate-400" />
                      </motion.div>
                    </div>

                    {/* ROLE */}
                    <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-950 group-hover:text-sky-600 transition-colors duration-300">
                      {experience.role}
                    </h3>

                    {/* ORGANIZATION */}
                    <p className="text-base md:text-lg font-medium text-slate-500 mt-2">
                      {experience.organization}
                    </p>

                    {/* DETAILS */}
                    <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 text-xs text-slate-400 font-medium">
                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                        <CalendarDays size={14} className="text-slate-500" />
                        {experience.period}
                      </div>
                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                        <MapPin size={14} className="text-slate-500" />
                        {experience.location}
                      </div>
                    </div>

                    {/* DESCRIPTION */}
                    <p className="text-sm md:text-base text-slate-500 leading-8 mt-7 max-w-3xl border-l-2 border-slate-100 pl-4">
                      {experience.description}
                    </p>

                    {/* CONTRIBUTIONS */}
                    <div className="mt-8 bg-[#f8fafc] rounded-2xl p-6 border border-slate-100">
                      <p className="text-xs font-semibold tracking-[0.15em] uppercase text-slate-400 mb-5 flex items-center gap-2">
                        <Sparkles size={14} className="text-sky-400" />
                        Activities & contributions
                      </p>

                      <div className="space-y-4">
                        {experience.contributions.map((contribution, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 0.4,
                              delay: 0.1 + i * 0.08,
                              ease: "easeOut",
                            }}
                            className="flex items-start gap-3"
                          >
                            <div className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5 shadow-sm group-hover:border-sky-200 transition-colors">
                              <ArrowUpRight
                                size={14}
                                className="text-slate-500 group-hover:text-sky-500 transition-colors"
                              />
                            </div>
                            <p className="text-sm text-slate-600 leading-7">
                              {contribution}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* TAGS */}
                    <div className="flex flex-wrap gap-2 mt-8 pt-7 border-t border-slate-100">
                      {experience.tags.map((tag) => (
                        <motion.span
                          key={tag}
                          whileHover={{ y: -2, scale: 1.05 }}
                          className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600 cursor-default hover:bg-slate-100 hover:border-slate-300 transition-all shadow-sm"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHAT I VALUE */}
      <section className="relative border-t border-slate-200 bg-white z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20 items-center">
            {/* LEFT */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.div
                variants={fadeUpItem}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-400 font-semibold bg-slate-50 px-4 py-2 rounded-full border border-slate-200/60"
              >
                <motion.span
                  animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Sparkles size={15} className="text-sky-500" />
                </motion.span>
                Beyond the job title
              </motion.div>

              <motion.h2
                variants={fadeUpItem}
                className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.15] mt-6 text-slate-950"
              >
                Every experience
                <br />
                <span className="text-slate-400">teaches something.</span>
              </motion.h2>
            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
            >
              <motion.p
                variants={fadeUpItem}
                className="text-base text-slate-500 leading-8"
              >
                I believe professional growth is not only about the roles we
                hold, but also about the problems we solve, the people we work
                with, the mistakes we learn from, and the curiosity we bring
                into every opportunity.
              </motion.p>

              <motion.p
                variants={fadeUpItem}
                className="text-base text-slate-500 leading-8 mt-5"
              >
                Each experience is another step toward becoming a better
                developer, collaborator, and technology professional.
              </motion.p>

              <motion.div
                variants={fadeUpItem}
                className="flex items-center gap-4 mt-8 p-4 rounded-2xl bg-[#f8fafc] border border-slate-100 w-fit pr-6"
              >
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center shadow-sm"
                >
                  <Building2 size={20} className="text-slate-700" />
                </motion.div>
                <p className="text-sm font-medium text-slate-700">
                  Learning through real experiences.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
        className="relative border-t border-slate-200 bg-[#f8fafc] z-10"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 bg-slate-900 rounded-3xl p-8 md:p-12 shadow-xl overflow-hidden relative">
            {/* Decorative gradient inside CTA */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-sky-500/20 blur-3xl rounded-full pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-indigo-500/20 blur-3xl rounded-full pointer-events-none" />

            <motion.div variants={fadeUpItem} className="relative z-10">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-400">
                What&apos;s next?
              </p>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-4 text-white">
                Still growing. Still building.
              </h2>
              <p className="text-slate-400 mt-4 leading-7 max-w-xl">
                I&apos;m always looking forward to new challenges,
                collaborations, and experiences that help me grow further.
              </p>
            </motion.div>

            <motion.div variants={fadeUpItem} className="relative z-10">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 bg-white text-slate-950 rounded-xl px-6 py-3.5 text-sm font-medium hover:bg-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg shrink-0"
              >
                Let&apos;s connect
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ANIMATION KEYFRAMES */}
      <style>{`
        @keyframes ping {
          0% { transform: scale(1); opacity: 0.6; }
          80%, 100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </main>
  );
}