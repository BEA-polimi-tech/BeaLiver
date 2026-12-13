import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type WelcomeProps = SliceComponentProps<Content.WelcomeSlice>;

const Welcome: FC<WelcomeProps> = ({ slice }) => {
  return (
    <>
      <div className="-mt-2 md:-mt-4 lg:-mt-6 flex flex-col lg:flex-row mx-auto justify-between items-center pb-4 md:pb-5 lg:pb-6 gap-8 lg:gap-0">
        <div className="min-w-0 p-0 md:p-4 lg:py-6 lg:pr-4 text-white text-center lg:text-left">

          <h1 id="homepage-hero-title" className="home-hero-title pb-4">Biomedical<br />Engineering<br />Association</h1>

          <div className="text-sm md:text-base text-gray-100">
            <PrismicRichText field={slice.primary.under_title} />
          </div>
        </div>

        <span className="w-full lg:w-[38%] lg:shrink-0 flex justify-center">
          <PrismicNextImage
            field={slice.primary.image}
            className="w-full max-w-[280px] md:max-w-[350px] lg:max-w-full h-auto"
          />
        </span>
      </div>
      <div>
        <a
          href="#home-who-we-are"
          className="group mt-3 md:mt-5 lg:mt-6 inline-flex w-full flex-col items-center text-white transition-opacity duration-300 hover:opacity-80 focus:outline-none focus-visible:opacity-80"
          aria-label="Find out more"
        >
          <div className="mx-auto text-center text-sm font-light">
            <PrismicRichText field={slice.primary.find_out_more} />
          </div>
          <div className="mt-2 transition-transform duration-300 group-hover:translate-y-1 group-focus-visible:translate-y-1">
            <PrismicNextImage
              className="mx-auto"
              field={slice.primary.find_out_more_arrow}
            />
          </div>
        </a>
      </div>
    </>
  );
};

export default Welcome;
