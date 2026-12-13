import { type Metadata } from "next";

import { SliceZone } from "@prismicio/react";

import { createClient } from "@/prismicio";
import { components } from "@/slices";
import Link from "next/link";

export default async function Home() {
  const client = createClient();
  const home = await client.getByUID("page", "home");
  const joinPage = await client.getByUID("page", "joinus").catch(() => null);
  const qrSlice = joinPage?.data.slices.find((slice) =>
    slice.slice_type === "become_a_member" && slice.variation === "withQr"
  );
  const homeSlices = home.data.slices.map((slice) => {
    if (slice.slice_type !== "become_a_member" || slice.variation !== "default") return slice;
    if (!qrSlice || qrSlice.slice_type !== "become_a_member" || qrSlice.variation !== "withQr") return slice;
    if (!qrSlice.primary.memberqr.url || !qrSlice.primary.bealiverqr.url) return slice;
    return {
      ...qrSlice,
      ...slice,
      variation: qrSlice.variation,
      primary: {
        ...slice.primary,
        memberqr: qrSlice.primary.memberqr,
        bealiverqr: qrSlice.primary.bealiverqr,
      },
    };
  });
  const [heroSlice, ...remainingSlices] = homeSlices;
  const about = remainingSlices.find((slice) => slice.slice_type === "hp_about");
  const numbers = remainingSlices.filter((slice) => slice.slice_type === "hp_banda");
  const orderedSlices = remainingSlices.filter((slice) => slice.slice_type !== "hp_banda");
  const aboutIndex = orderedSlices.findIndex((slice) => slice.slice_type === "hp_about");

  return (
    <>
      {heroSlice ? <SliceZone slices={[heroSlice]} components={components} /> : null}
      {remainingSlices.length > 0 ? (
        <div id="home-after-hero">
          {aboutIndex >= 0 && about ? (
            <>
              <SliceZone slices={orderedSlices.slice(0, aboutIndex + 1)} components={components} />
              <SliceZone slices={numbers} components={components} />
              <div className="mb-8 mt-4 bg-white/10 rounded-2xl backdrop-blur-sm mx-auto w-full md:w-2/3 p-5 md:p-7 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                <span className="text-base md:text-lg text-white text-center">Do you want to support us?</span>
                <Link href="/contacts#contact-form" className="shrink-0 inline-flex items-center gap-2 border text-sm border-white rounded-lg px-6 py-2 text-white hover:bg-white hover:text-black transition-colors">Of course <span aria-hidden="true">→</span></Link>
              </div>
              <SliceZone slices={orderedSlices.slice(aboutIndex + 1)} components={components} />
            </>
          ) : <SliceZone slices={remainingSlices} components={components} />}
        </div>
      ) : null}
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const client = createClient();
  const home = await client.getByUID("page", "home");

  return {
    description: home.data.meta_description,
    openGraph: {
      images: [{ url: home.data.meta_image.url ?? "" }],
    },
  };
}
