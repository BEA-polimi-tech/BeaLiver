import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type WelcomeProps = SliceComponentProps<Content.WelcomeSlice>;

const Welcome: FC<WelcomeProps> = ({ slice }) => {
  return (
    <section className="homepage-hero text-white">
      <div className="homepage-hero-content">
        <div className="homepage-hero-copy">
          <h1 className="hero-main-title uppercase">
            Biomedical
            <br />
            Engineering
            <br />
            Association
          </h1>
          <div className="homepage-hero-subtitle uppercase tracking-[0.04em] text-white/95">
            Student association of<br /><span className="whitespace-nowrap">Politecnico di Milano</span>
          </div>
        </div>
        <div className="homepage-logo-slot">
          <PrismicNextImage
            field={slice.primary.image}
            className="homepage-hero-logo object-contain mx-auto"
          />
        </div>
      </div>

      <a
        href="#home-who-we-are"
        className="homepage-scroll-cue group inline-flex flex-col items-center text-white transition-opacity duration-300 hover:opacity-80 focus-visible:outline focus-visible:outline-white"
        aria-label="Find out more"
      >
        <div className="text-[16px] uppercase tracking-[0.04em]">
          Find out more
        </div>

        <svg aria-hidden="true" className="mt-1 h-5 w-5 transition-transform group-hover:translate-y-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m6 9 6 6 6-6" /></svg>
      </a>
    </section>
  );
};

export default Welcome;
