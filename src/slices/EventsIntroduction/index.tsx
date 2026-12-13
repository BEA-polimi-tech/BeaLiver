import { FC } from "react";
import { Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";

export type EventsIntroductionProps =
  SliceComponentProps<Content.EventsIntroductionSlice>;

const EventsIntroduction: FC<EventsIntroductionProps> = ({ slice }) => {
  const {
    events_description,
  } = slice.primary;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="text-white"
    >
      <h1 className="home-hero-title text-center pt-6 mb-8">Activities beyond research</h1>
      <div className="text-sm md:text-base mb-10 md:mb-12 lg:mb-16">
        <PrismicRichText field={events_description} />
      </div>
    </section>
  );
};

export default EventsIntroduction;
