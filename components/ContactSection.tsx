/* eslint-disable @next/next/no-img-element */
import { contactLinks, profile } from "@/components/data";
import { ArrowRightIcon } from "./icons";

export function ContactSection() {
  return (
    <section className="py-32 px-6 md:px-12 lg:px-24 bg-grid-cream relative overflow-hidden">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <div className="w-full mb-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
            <div className="flex-1 order-2 md:order-1">
              <h2 className="font-times new roman text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm text-theme-brand">
                Let&apos;s build something beautiful together. Reach out!
              </h2>
              <p className="font-serif text-xl md:text-2xl italic opacity-80 max-w-xl">
                Let&apos;s build something beautiful together. Reach out!
              </p>
            </div>
            <div className="relative w-36 h-36 md:w-64 md:h-64 animate-float order-1 md:order-2 shrink-0">
              <img
                src="/Campfire.png"
                alt="Campfire"
                className="absolute inset-0 h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
        <div className="w-full max-w-xl space-y-6">
          <div className="flex flex-col gap-4">
            {contactLinks.map(([label, value, href]: [string, string, string]) => (
              <a
                key={label}
                href={href}
                className="flex items-center justify-between gap-4 group cursor-pointer hover:bg-theme-brand/5 p-4 rounded-xl transition-colors w-full text-left"
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-theme-brand/20 flex items-center justify-center text-theme-brand group-hover:bg-theme-brand group-hover:text-theme-bg transition-colors">
                    <span className="font-times new roman text-2xl">{label.slice(0, 1)}</span>
                  </div>
                  <span className="font-times new roman text-2xl md:text-3xl pt-1 text-theme-brand">{label}</span>
                </div>
                <span className="font-serif opacity-60 group-hover:opacity-100 block text-lg text-theme-brand">
                  {value}
                </span>
              </a>
            ))}
          </div>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full p-6 bg-theme-brand text-theme-bg rounded-xl hover:bg-theme-brand/90 transition-colors group mt-8"
          >
            <span className="font-times new roman text-2xl md:text-3xl pt-1">View Resume</span>
            <ArrowRightIcon className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
