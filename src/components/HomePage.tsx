import React from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { toParagraphs } from "@/lib/utils";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import ContactSection from "@/components/section/contact-section";
import PhotosSection from "@/components/section/photos-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";

const STAGGER = 0.05;

export interface HomePost {
  id: string;
  title: string;
  publishedAt: string;
}

function WritingSection({ posts }: { posts: HomePost[] }) {
  const { label, link } = DATA.sections.writing;
  if (posts.length === 0) return null;
  return (
    <section id="writing">
      <div className="flex min-h-0 flex-col gap-y-4">
        <div className="flex items-center w-full">
          <h2 className="text-primary text-sm font-medium">{label}</h2>
          <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
        </div>
        <div className="flex flex-col gap-5">
          {posts.map((post, id) => (
            <a
              key={post.id}
              className="flex items-start gap-x-2 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              href={`/blog/${post.id}`}
            >
              <span className="text-xs font-mono tabular-nums font-medium mt-[5px]">
                {String(id + 1).padStart(2, "0")}.
              </span>
              <div className="flex flex-col gap-y-2 flex-1">
                <p className="flex items-start gap-1 tracking-tight text-lg font-medium">
                  <span className="group-hover:text-foreground transition-colors">
                    {post.title}
                  </span>
                  <ChevronRight
                    className="mt-1.5 size-4 shrink-0 stroke-3 text-muted-foreground opacity-0 -translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                    aria-hidden
                  />
                </p>
                <p className="text-xs text-muted-foreground">
                  {post.publishedAt}
                </p>
              </div>
            </a>
          ))}
        </div>
        <a
          href={link.href}
          className="group inline-flex h-9 w-fit items-center gap-1 self-end rounded-lg border border-border px-3 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {link.label}
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </a>
      </div>
    </section>
  );
}

const sectionComponents: Record<string, React.ReactNode> = {
  about: (
    <section id="about">
      <div className="flex min-h-0 flex-col gap-y-4">
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center w-full">
            <h2 className="text-primary text-sm font-medium">
              {DATA.sections.about.label}
            </h2>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
        </div>
        <div className="prose max-w-full text-pretty sm:text-lg leading-snug text-muted-foreground dark:prose-invert">
          {toParagraphs(DATA.summary).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  ),
  work: (
    <section id="work">
      <div className="flex min-h-0 flex-col gap-y-6">
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center w-full">
            <h2 className="text-primary text-sm font-medium">
              {DATA.sections.work.label}
            </h2>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
        </div>
        <BlurFade>
          <WorkSection />
        </BlurFade>
      </div>
    </section>
  ),
  education: (
    <section id="education">
      <div className="flex min-h-0 flex-col gap-y-6">
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center w-full">
            <h2 className="text-primary text-sm font-medium">
              {DATA.sections.education.label}
            </h2>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
        </div>
        <div className="flex flex-col gap-8">
          {DATA.education.map((education, index) => (
            <BlurFade
              key={education.school}
              delay={index * STAGGER}
            >
              <div className="flex items-center gap-x-3 justify-between group">
                <div className="flex items-center gap-x-3 flex-1 min-w-0">
                  {education.logoUrl ? (
                    <img
                      src={education.logoUrl}
                      alt={education.school}
                      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
                    />
                  ) : (
                    <div
                      aria-hidden
                      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none flex items-center justify-center text-sm font-semibold text-muted-foreground"
                    >
                      {education.school.charAt(0)}
                    </div>
                  )}
                  <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                    <div className="font-medium leading-none flex items-center gap-2">
                      {education.school}
                    </div>
                    <div className="font-sans text-sm text-muted-foreground">
                      {education.degree}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm tabular-nums text-muted-foreground text-right flex-none">
                  <span>
                    {education.start} - {education.end}
                  </span>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  ),
  skills: (
    <section id="skills">
      <div className="flex min-h-0 flex-col gap-y-4">
        <div className="flex flex-col gap-y-4">
          <div className="flex items-center w-full">
            <h2 className="text-primary text-sm font-medium">
              {DATA.sections.skills.label}
            </h2>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {DATA.skills.map((skill, id) => (
            <li key={skill.name}>
              <BlurFade delay={id * 0.03}>
                <span className="inline-flex h-9 items-center gap-2 rounded-lg border bg-background px-3 text-sm font-medium">
{skill.name}
                </span>
              </BlurFade>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ),
  projects: <ProjectsSection />,
  photos: <PhotosSection />,
  contact: (
    <section id="contact">
      <BlurFade>
        <ContactSection />
      </BlurFade>
    </section>
  ),
};

export default function HomePage({ posts = [] }: { posts?: HomePost[] }) {
  sectionComponents.writing = <WritingSection posts={posts} />;
  const orderedSections = Object.entries(DATA.sections)
    .filter(([, s]) => s.enabled)
    .sort(([, a], [, b]) => a.order - b.order)
    .map(([key]) => key);

  return (
    <div className="min-h-dvh flex flex-col gap-12 sm:gap-14 relative">
        <section id="hero">
          <div className="mx-auto w-full max-w-2xl space-y-6">
            <img
              alt={DATA.name}
              src={DATA.avatarUrl}
              width={320}
              height={320}
              fetchPriority="high"
              decoding="async"
              className="size-24 md:size-31 border rounded-full shadow-lg ring-4 ring-muted object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-4">
              <div className="gap-1 flex flex-col">
                <h1 className="font-bold text-3xl sm:text-4xl lg:text-3xl tracking-tight">
                  {`Hi, I'm ${DATA.name.split(" ")[0]}`}
                </h1>
                <p className="text-muted-foreground max-w-[600px]">
                  {DATA.designation}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {DATA.sections.contact.availability ? (
                  <a
                    href="#contact"
                    className="inline-flex bg-primary rounded-full px-4 py-2 text-background font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {DATA.sections.contact.availability.primary.label}
                  </a>
                ) : (
                  <a
                    href={DATA.contact.social.X.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex bg-primary rounded-full px-4 py-2 text-background font-medium"
                  >
                    Follow on X
                  </a>
                )}
                {DATA.resume && (
                  <a
                    href={DATA.resume.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 rounded-full border bg-background/60 px-4 py-2 font-medium text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    {DATA.resume.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                    <ArrowUpRight
                      className="size-4 transition-transform group-hover:-translate-y-px group-hover:translate-x-px"
                      aria-hidden
                    />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      {orderedSections.map((key) => (
        <React.Fragment key={key}>{sectionComponents[key]}</React.Fragment>
      ))}
    </div>
  );
}
