import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";

export type HpAboutProps = SliceComponentProps<Content.HpAboutSlice>;

const HpAbout: FC<HpAboutProps> = ({ slice }) => {
  return (
    <div id="home-who-we-are" className="pt-12 md:pt-16 lg:pt-24 pb-8 scroll-mt-8">

      <h2 className="text-white section-title text-center">Grow, connect, innovate</h2>

      <div className="flex flex-col md:flex-row items-start gap-6 pt-8 font-light">
        <div className="w-full md:w-1/2">
          <PrismicNextImage
            field={slice.primary.image}
            className="w-full h-auto rounded-lg"
          />
        </div>

        <div className="w-full md:w-1/2 text-white p-0 md:p-4">

          <div className="text-sm md:text-base mb-6 [&_p]:mb-4">
            <PrismicRichText field={slice.primary.description} />
          </div>

          <div>
            <PrismicNextLink
              field={slice.primary.button}
              className="group inline-flex items-center gap-2 border border-white rounded-lg px-6 py-2 hover:bg-white hover:text-black transition-colors text-sm md:text-base"
            >
              Who we are
              <span className="text-lg font-bold transition-transform group-hover:translate-x-1">
                &#8594;
              </span>
            </PrismicNextLink>
          </div>
        </div>
      </div>


    </div>
  );
};

export default HpAbout;
