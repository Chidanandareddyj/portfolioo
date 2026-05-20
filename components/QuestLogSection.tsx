"use client";

import { useState } from "react";

import { experiences } from "@/components/data";
import { ChevronIcon } from "./icons";
import { SectionHeader } from "./SectionHeader";

export function QuestLogSection() {
  const [openExperience, setOpenExperience] = useState(0);

  return (
    <section id="quest-log" className="py-32 px-6 md:px-12 lg:px-24 bg-theme-text/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <SectionHeader
          title="Quest"
          accent="Log"
          description="My work experience and previous guild affiliations."
          image="/Quest.png"
          imageAlt="Quest"
          reverse
        />

        <div className="w-full max-w-4xl flex flex-col gap-8 md:gap-16">
          {experiences.map((experience, index) => {
            const open = openExperience === index;

            return (
              <div key={experience.role} className="relative pl-0 md:pl-8 border-l-0 md:border-l-2 border-theme-text/10">
                <div className="hidden md:block absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-theme-bg border-2 border-theme-brand" />
                <button
                  type="button"
                  className="w-full text-left mb-2 group cursor-pointer"
                  onClick={() => setOpenExperience(open ? -1 : index)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-2">
                        <span className="font-times new roman text-3xl md:text-5xl text-theme-text tracking-tight">
                          {experience.role}
                        </span>
                        <span className="font-serif italic text-xl md:text-2xl text-theme-brand opacity-90">
                          @ {experience.company}
                        </span>
                      </h3>
                      <p className="font-mono text-sm tracking-widest uppercase text-theme-text/50">
                        {experience.period} · {experience.location}
                      </p>
                    </div>
                    <ChevronIcon open={open} />
                  </div>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <ul className="space-y-4 mb-8">
                      {experience.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-4 items-start font-raleway text-sm md:text-lg leading-relaxed text-theme-text/80"
                        >
                          <span className="text-theme-brand/60 font-sans mt-1.5 text-sm shrink-0">❖</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="font-times new roman text-xl text-theme-text/40 mr-2 flex items-center">Tech:</span>
                      {experience.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono tracking-wider px-2.5 py-1 rounded-full bg-theme-text/5 text-theme-text/60 whitespace-nowrap cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
