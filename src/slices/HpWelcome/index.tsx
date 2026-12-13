import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type WelcomeProps = SliceComponentProps<Content.WelcomeSlice>;

const Welcome: FC<WelcomeProps> = ({ slice }) => {
  return (
    <section className="homepage-hero flex flex-col items-center justify-between pt-1 pb-3 text-white">
      <div className="flex-1 flex flex-col items-center justify-start w-full text-center">
        <div className="mb-1">
          <PrismicNextImage
            field={slice.primary.image}
            className="homepage-hero-logo object-contain mx-auto"
          />
        </div>

        <h1 className="hero-main-title uppercase">
          Biomedical
          <br />
          Engineering
          <br />
          Association
        </h1>

        <div className="homepage-hero-subtitle mt-2 uppercase tracking-[0.04em] text-white/95">
          <PrismicRichText field={slice.primary.under_title} />
        </div>
      </div>

      <a
        href="#home-who-we-are"
        className="group mt-3 shrink-0 inline-flex flex-col items-center text-white transition-opacity duration-300 hover:opacity-80 focus-visible:outline focus-visible:outline-white"
        aria-label="Find out more"
      >
        <div className="text-[16px] uppercase tracking-[0.04em]">
          Find out more
        </div>

        <div className="mt-2 transition-transform duration-300 group-hover:translate-y-1">
          <PrismicNextImage
            className="mx-auto"
            field={slice.primary.find_out_more_arrow}
          />
        </div>
      </a>
    </section>
  );
};

export default Welcome;
