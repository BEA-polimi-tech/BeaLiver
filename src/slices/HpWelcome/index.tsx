import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type WelcomeProps = SliceComponentProps<Content.WelcomeSlice>;

const Welcome: FC<WelcomeProps> = ({ slice }) => {
  return (
    <section className="min-h-[calc(100vh-110px)] flex flex-col items-center justify-between py-8 md:py-10 lg:py-12 text-white">
      <div className="flex-1 flex flex-col items-center justify-center w-full text-center">
        <div className="mb-8 md:mb-10 lg:mb-12">
          <PrismicNextImage
            field={slice.primary.image}
            className="w-[110px] md:w-[130px] lg:w-[150px] h-auto object-contain mx-auto"
          />
        </div>

        <h1 className="hero-main-title text-white uppercase">
          Biomedical
          <br />
          Engineering
          <br />
          Association
        </h1>

        <div className="mt-5 md:mt-6 text-[16px] md:text-[18px] uppercase tracking-[0.04em] text-white/95">
          <PrismicRichText field={slice.primary.under_title} />
        </div>
      </div>

      <a
        href="#home-who-we-are"
        className="group inline-flex flex-col items-center text-white transition-opacity duration-300 hover:opacity-80 focus:outline-none"
        aria-label="Find out more"
      >
        <div className="text-[14px] md:text-[15px] uppercase tracking-[0.04em]">
          <PrismicRichText field={slice.primary.find_out_more} />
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
