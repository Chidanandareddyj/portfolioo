/* eslint-disable @next/next/no-img-element */
import { assetBase } from "./data";

type SectionHeaderProps = {
  title: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
  reverse?: boolean;
};

export function SectionHeader({ title, accent, description, image, imageAlt, reverse = false }: SectionHeaderProps) {
  return (
    <div className="w-full mb-16">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 text-left">
        <div className={`${reverse ? "order-2 md:order-2 text-center md:text-right" : "order-2 md:order-1"} flex-1`}>
          <h2
            className={`font-mondwest text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-sm ${
              reverse ? "text-theme-text text-center md:text-right" : "text-theme-brand"
            }`}
          >
            {title} <span className={reverse ? "text-theme-brand" : "text-theme-text"}>{accent}</span>
          </h2>
          <p
            className={`font-serif text-xl md:text-2xl italic opacity-80 max-w-xl ${
              reverse ? "mx-auto md:mx-0 md:ml-auto text-center md:text-right" : ""
            }`}
          >
            {description}
          </p>
        </div>
        <div
          className={`relative shrink-0 animate-float ${
            reverse ? "order-1 md:order-1 w-32 h-32 md:w-48 md:h-48" : "order-1 md:order-2 w-48 h-48 md:w-64 md:h-64"
          }`}
        >
          <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-contain" />
        </div>
      </div>
    </div>
  );
}
