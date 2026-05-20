/* eslint-disable @next/next/no-img-element */
import { footerLinks, profile } from "@/components/data";

export function FooterSection() {
  return (
    <footer className="relative w-full h-[80vh] md:h-[80vh] flex flex-col justify-end overflow-hidden pb-24 md:pb-16 text-white pt-32 bg-black">
      <img
        src="/Footer.jpg"
        alt="Footer Background"
        className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none opacity-90"
      />
      <div className="absolute inset-0 bg-black/40 z-0" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-0" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-end gap-12 mt-auto">
        <div>
          <h2 className="font-mondwest text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 drop-shadow-sm">
            Let&apos;s build the future.
          </h2>
          <p className="font-serif text-lg md:text-xl text-white/70 italic max-w-md drop-shadow-sm mb-6">
            My inbox is always open. Reach out and let&apos;s start crafting.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="relative group inline-flex items-center gap-2 font-serif text-2xl md:text-3xl italic hover:text-white/80 transition-colors underline decoration-1 underline-offset-[6px]"
          >
            {profile.email}
          </a>
        </div>
        <div className="flex flex-col items-start md:items-end gap-6 text-white">
          <div className="flex items-center gap-6 font-raleway text-sm md:text-lg drop-shadow-sm">
            {footerLinks.map((link: { label: string; href: string }) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="hover:text-white/80 transition-colors">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
