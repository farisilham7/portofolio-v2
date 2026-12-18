import {
  ArrowUpRight,
  Code2,
  Database,
  Layers,
  Mail,
  Sparkles,
  Terminal,
} from "lucide-react";
import { PROFILE, PROJECTS, SKILLS } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { TiltCard } from "@/components/ui/TiltCard";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
} from "@/components/ui/SocialIcons";

export default function Home() {
  const heroProject = PROJECTS.find((p) => p.featured);
  const otherProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Subtle Background Grid & Ambient Orbs */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[350px] w-[450px] rounded-full bg-[#C6A75E]/10 blur-[120px]" />
      </div>

      {/* Floating Glass Navbar */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4">
        <nav className="mx-auto flex max-w-4xl items-center justify-between rounded-2xl border border-white/10 bg-[#09090B]/70 px-5 py-3 backdrop-blur-md">
          <a
            href="#top"
            className="flex items-center gap-2 font-mono text-sm font-bold tracking-wider text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#C6A75E]/40 bg-[#C6A75E]/10 text-[#C6A75E]">
              {PROFILE.initials}
            </span>
            <span className="hidden sm:inline">Faris Ilham</span>
          </a>

          <div className="flex items-center gap-5 text-xs font-medium text-zinc-400 sm:text-sm">
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
            <a href="#projects" className="transition-colors hover:text-white">
              Projects
            </a>
            <a href="#skills" className="transition-colors hover:text-white">
              Skills
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main
        id="top"
        className="mx-auto max-w-5xl px-6 pt-32 pb-20 sm:pt-40 sm:pb-28"
      >
        {/* HERO SECTION (Interaktivitas 8/10) */}
        <section className="relative flex flex-col items-start justify-center">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 font-mono text-xs text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open for Collaborations &amp; Opportunities
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl sm:leading-[1.1]">
              {PROFILE.name}
              <span className="block bg-gradient-to-r from-indigo-400 via-white to-[#C6A75E] bg-clip-text text-transparent">
                Full-Stack Developer
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.tagline}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-indigo-500"
                >
                  Lihat Proyek Unggulan
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <CopyEmailButton email={PROFILE.email} />
              </MagneticButton>
            </div>
          </Reveal>

          {/* Social Icons (Magnetic) */}
          <Reveal delay={0.32}>
            <div className="mt-10 flex items-center gap-3">
              {[
                { href: PROFILE.socials.github, icon: GithubIcon, label: "GitHub" },
                {
                  href: PROFILE.socials.linkedin,
                  icon: LinkedinIcon,
                  label: "LinkedIn",
                },
                {
                  href: PROFILE.socials.instagram,
                  icon: InstagramIcon,
                  label: "Instagram",
                },
                {
                  href: `mailto:${PROFILE.email}`,
                  icon: Mail,
                  label: "Email",
                },
              ].map((social) => (
                <MagneticButton key={social.label} strength={0.35}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-[#C6A75E]/50 hover:text-[#C6A75E]"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </MagneticButton>
              ))}
            </div>
          </Reveal>
        </section>

        {/* ABOUT & BENTO GRID */}
        <section id="about" className="mt-28 scroll-mt-28">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
                01 / About
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3">
            <Reveal delay={0.05} className="md:col-span-2">
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-8">
                <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-[#C6A75E]">
                  <Sparkles className="h-4 w-4" />
                  Latar Belakang &amp; Fokus
                </div>
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                  Merancang sistem web yang rapi, terstruktur, dan siap dipakai.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Saya seorang mahasiswa Informatika sekaligus pengajar TIK yang
                  berfokus pada pengembangan aplikasi web <strong>Full-Stack</strong>. Saya
                  menyukai alur kerja rekayasa perangkat lunak yang jelas—mulai
                  dari perencanaan PRD, desain skema database PostgreSQL, hingga
                  deployment modern di Vercel.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md sm:p-8">
                <div className="font-mono text-xs text-zinc-400">
                  CORE ARCHITECTURE
                </div>
                <div className="mt-4">
                  <div className="text-3xl font-bold text-white">v1.0.0</div>
                  <p className="mt-1 text-sm text-zinc-400">
                    KeesMU live di produksi dengan Supabase Auth &amp; Row Level
                    Security.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FEATURED PROJECTS (Interaktivitas 8/10) */}
        <section id="projects" className="mt-28 scroll-mt-28">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
                02 / Featured Projects
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
          </Reveal>

          {/* Hero Project Card: KeesMU */}
          {heroProject && (
            <Reveal delay={0.08}>
              <TiltCard className="p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                  <div className="max-w-2xl">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#C6A75E]/40 bg-[#C6A75E]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#C6A75E]">
                        {heroProject.badge}
                      </span>
                      <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] text-indigo-300">
                        Production Ready
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      {heroProject.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                      {heroProject.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {heroProject.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-zinc-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-3 md:flex-col">
                    <MagneticButton>
                      <a
                        href={heroProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C6A75E] px-5 py-2.5 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90"
                      >
                        Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </MagneticButton>
                    <MagneticButton>
                      <a
                        href={heroProject.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30"
                      >
                        <GithubIcon className="h-4 w-4" />
                        Source Code
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          )}

          {/* Other Projects Grid */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {otherProjects.map((project, idx) => (
              <Reveal key={project.id} delay={0.12 + idx * 0.08}>
                <TiltCard className="flex h-full flex-col justify-between p-6">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-400">
                      {project.badge}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-zinc-300 transition-colors hover:text-[#C6A75E]"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS / TECH STACK */}
        <section id="skills" className="mt-28 scroll-mt-28">
          <Reveal>
            <div className="mb-8 flex items-center gap-3">
              <span className="font-mono text-xs uppercase tracking-widest text-indigo-400">
                03 / Tech Stack
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
          </Reveal>

          <div className="grid gap-4 md:grid-cols-3">
            {SKILLS.map((group, idx) => {
              const Icon =
                idx === 0 ? Code2 : idx === 1 ? Database : Terminal;
              return (
                <Reveal key={group.category} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md">
                    <div className="mb-4 flex items-center gap-2 text-white">
                      <Icon className="h-4 w-4 text-indigo-400" />
                      <h3 className="font-semibold">{group.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* CONTACT & FOOTER */}
        <section id="contact" className="mt-28 scroll-mt-28">
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/10 via-white/[0.02] to-[#C6A75E]/10 p-8 text-center backdrop-blur-md sm:p-12">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#C6A75E]">
                <Layers className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Mari Bangun Sesuatu yang Bermanfaat
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
                Terbuka untuk diskusi proyek web, kolaborasi freelance, atau
                sekadar menyapa seputar teknologi dan Informatika.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#09090B] transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" />
                    Kirim Email
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <CopyEmailButton email={PROFILE.email} />
                </MagneticButton>
              </div>
            </div>
          </Reveal>

          <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
            <p className="font-mono">
              &copy; {new Date().getFullYear()} {PROFILE.name}. Built with
              Next.js &amp; Framer Motion.
            </p>
            <div className="flex items-center gap-4 font-mono">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}