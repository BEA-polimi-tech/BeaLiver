import { FC } from "react";
import { asText, Content } from "@prismicio/client";
import { PrismicRichText, SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

export type FiltersProps = SliceComponentProps<Content.FiltersSlice>;

const Filters: FC<FiltersProps> = ({ slice }) => {
  const {
    items,
  } = slice.primary;

  const currentEvents = items.filter((item) => {
    return asText(item.tag_past_present).trim().toLowerCase() === "present";
  });
  const pastEvents = items.filter((item) => {
    return asText(item.tag_past_present).trim().toLowerCase() === "past";
  });

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="pt-2 pb-12 md:pt-4 md:pb-12"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentEvents.map((item, index) => (
          <div key={index} className="flex flex-col">
            <div className="aspect-video overflow-hidden rounded-lg">
              <PrismicNextImage
                field={item.item_photo}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="event-title text-xl font-normal mb-2 text-white pt-4 [&_*]:!font-normal">
              <PrismicRichText field={item.item_title} />
            </div>

            <div className="text-gray-400 mb-2">
              <PrismicRichText field={item.item_description} />
            </div>

            <div className="event-date text-white opacity-80 font-normal">
              <PrismicRichText field={item.item_info} />
            </div>
          </div>
        ))}
      </div>

      <h2 className="section-title text-center mb-8 text-white pt-12 md:pt-20">Past events</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pastEvents.map((item, index) => (
          <div key={index} className="flex flex-col">
            <div className="aspect-video overflow-hidden rounded-lg">
              <PrismicNextImage
                field={item.item_photo}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="event-title text-xl font-normal mb-2 text-white pt-4 [&_*]:!font-normal">
              <PrismicRichText field={item.item_title} />
            </div>

            <div className="text-gray-400 mb-2">
              <PrismicRichText field={item.item_description} />
            </div>

            <div className="event-date text-white opacity-80 font-normal">
              <PrismicRichText field={item.item_info} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Filters;
