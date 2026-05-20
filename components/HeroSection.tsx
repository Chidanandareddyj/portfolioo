/* eslint-disable @next/next/no-img-element */
import { pathCards, profile } from "./data";
import { PathCard } from "./PathCard";

export function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <img src="/background.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="absolute inset-0 flex flex-col justify-center items-center text-theme-bg p-4 text-center z-20">
        <div className="space-y-6 short:space-y-3 mb-8 short:mb-4 md:mb-16 animate-fade-in-up">
          <h1 className="font-mondwest text-5xl md:text-8xl lg:text-9xl tracking-tight leading-none text-theme-bg drop-shadow-lg">
            Hi! I am {profile.shortName}
          </h1>
          <p className="font-serif text-2xl md:text-4xl italic tracking-wide opacity-90">
            A{" "}
            <span className="underline decoration-wavy decoration-1 underline-offset-4 font-semibold text-theme-bg">
              Full-stack
            </span>{" "}
            developer building scalable, AI-powered applications.
          </p>
        </div>

        <div className="w-full max-w-5xl space-y-8 short:space-y-4 animate-fade-in-up delay-200">
          <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch w-full px-4 mb-4 md:mb-8">
            {pathCards.map((card) => (
              <PathCard key={card.number} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
