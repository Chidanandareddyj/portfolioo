/* eslint-disable @next/next/no-img-element */
import { skillGroups } from "@/components/data";

export function BackpackSection() {
  return (
    <section id="portfolio-start" className="py-24 px-6 md:px-12 lg:px-24 bg-grid-cream relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
          <div className="flex-1 order-2 md:order-1">
            <h2 className="font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand">
              From the <span className="text-theme-text">Backpack</span>
            </h2>
            <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl">
              Everything I need to build modern, scalable, and beautiful full-stack applications.
            </p>
          </div>
          <div className="relative w-48 h-48 md:w-64 md:h-64 animate-float order-1 md:order-2 shrink-0">
            <img
                src="/bagpack.png"
              alt="My Bagpack"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 w-full text-left">
          {skillGroups.map(([group, skills]: [string, string[]]) => (
            <div key={group} className="flex flex-col">
              <h3 className="font-times new roman text-3xl mb-6 text-theme-text border-b border-theme-text/10 pb-4">
                {group}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-1.5 rounded-full border border-theme-text/20 text-theme-text hover:bg-theme-brand hover:text-theme-bg hover:border-theme-brand transition-colors font-serif text-lg cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
