/* eslint-disable @next/next/no-img-element */
import { projects } from "@/components/data";
import { DesktopPreview } from "@/components/DesktopPreview";

function ProjectPreview({ project }: { project: (typeof projects)[number] }) {
  if (project.previewUrl) {
    return (
      <DesktopPreview
        src={project.previewUrl}
        title={`${project.title} page preview`}
      />
    );
  }

  if (project.preview === "cli") {
    return (
      <div className="absolute inset-0 bg-theme-bg p-4 font-raleway text-theme-text">
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-theme-text/10 bg-[#1a1a1a] shadow-sm">
          <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 font-mono text-[10px] tracking-wide text-white/40">
              feature-review
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-2.5 overflow-hidden p-3 font-mono text-[11px] leading-relaxed sm:text-xs">
            <p>
              <span className="text-theme-brand">$</span>{" "}
              <span className="text-white/80">npm i -g feature-review</span>
            </p>
            <p>
              <span className="text-theme-brand">$</span>{" "}
              <span className="text-white/80">feature-review map</span>
            </p>
            <p className="text-white/35">→ discovered 12 routes as features</p>
            <p>
              <span className="text-theme-brand">$</span>{" "}
              <span className="text-white/80">feature-review review --limit 3</span>
            </p>
            <p className="text-white/35">→ reviewed · findings validated · report written</p>
            <p className="mt-auto text-white/25">
              npm package · Cursor SDK · Next.js
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-theme-bg p-4 font-raleway text-theme-text">
      <div className="h-full rounded-xl border border-theme-text/10 bg-theme-text/3 p-4 shadow-sm">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-theme-brand/60" />
          <span className="h-3 w-3 rounded-full bg-theme-text/20" />
          <span className="h-3 w-3 rounded-full bg-theme-text/20" />
        </div>
        <div className="space-y-3">
          <p className="font-times new roman text-3xl text-theme-brand">{project.title}</p>
          <div className="h-3 w-3/4 rounded-full bg-theme-text/15" />
          <div className="h-3 w-1/2 rounded-full bg-theme-text/10" />
          <div className="mt-5 grid grid-cols-3 gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <div key={tag} className="h-16 rounded-lg border border-theme-text/10 bg-theme-bg shadow-sm" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BuildLogSection() {
  return (
    <section id="featured-builds" className="py-24 px-6 md:px-12 lg:px-24 bg-theme-bg relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
          <div className="flex-1 order-2 md:order-1">
            <h2 className="font-times new roman text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand">
              Build <span className="text-theme-text">Log</span>
            </h2>
            <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl">
              Some of my  projects.
            </p>
          </div>
          <div className="relative w-48 h-48 md:w-52 md:h-52 order-1 md:order-2 shrink-0">
            <img
              src="/Book.png"
              alt="Book"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col h-full rounded-2xl border border-theme-text/12 bg-theme-text/3 hover:bg-theme-text/6 transition-all duration-300 overflow-hidden hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative w-full aspect-video bg-theme-text/8 overflow-hidden">
                <ProjectPreview project={project} />
                <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/80 to-transparent pointer-events-none z-10" />
              </div>
              <div className="flex flex-col flex-1 gap-3 p-4 md:p-5">
                <h3 className="font-times new roman text-lg md:text-2xl leading-snug text-theme-text group-hover:text-theme-brand transition-colors duration-200">
                  {project.title}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] sm:text-[11px] font-pixel tracking-wide px-2 py-1 sm:px-2.5 sm:py-1 rounded-full border border-theme-text/15 bg-theme-text/5 text-theme-text/70 whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="font-raleway text-sm text-theme-text/60 leading-relaxed flex-1">{project.description}</p>
                {project.live || project.code ? (
                  <div className="flex gap-2 pt-1 mt-auto">
                    {project.live ? (
                      <a
                        href={project.live}
                        className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold tracking-wide py-2 px-3 rounded-lg bg-theme-brand text-theme-bg hover:bg-theme-brand/80 transition-colors duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {project.preview === "cli" ? "View npm" : "View Live"}
                      </a>
                    ) : null}
                    {project.code ? (
                      <a
                        href={project.code}
                        className="flex-1 flex items-center justify-center text-xs font-pixel font-semibold tracking-wide py-2 px-3 rounded-lg border border-theme-text/20 text-theme-text hover:bg-theme-text/8 transition-colors duration-200"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Code
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
