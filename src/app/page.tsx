import { Metadata } from "next";

import { SliceZone } from "@prismicio/react";
import * as prismic from "@prismicio/client";

import { createClient } from "@/prismicio";
import { components } from "@/slices";

// This component renders your homepage.
//
// Use Next's generateMetadata function to render page metadata.
//
// Use the SliceZone to render the content of the page.

export async function generateMetadata(): Promise<Metadata> {
  const client = createClient();
  try {
    const home = await client.getByUID("page", "home");

    return {
      title: prismic.asText(home.data.title),
      description: home.data.meta_description,
      openGraph: {
        title: home.data.meta_title ?? undefined,
        images: [{ url: home.data.meta_image.url ?? "" }],
      },
    };
  } catch {
    return {
      title: "Fizzi — 3D Animated E-Commerce",
      description: "A fully animated, 3D e-commerce landing page for the fictional soda brand Fizzi.",
    };
  }
}

export default async function Index() {
  // The client queries content from the Prismic API
  const client = createClient();
  let home;

  try {
    home = await client.getByUID("page", "home");
  } catch {
    // Prismic is not configured or unreachable — render fallback content
    return (
      <section
        className="min-h-screen w-screen bg-yellow-300 text-sky-950 flex flex-col items-center justify-center p-4"
      >
        <h1 className="text-7xl font-black uppercase leading-[.8] text-orange-500 md:text-[9rem]">
          Fizzi
        </h1>
        <p className="mt-6 text-5xl font-semibold text-sky-950 md:text-6xl">
          Content is loading…
        </p>
        <p className="mt-4 text-2xl font-normal text-sky-950 max-w-xl text-center">
          Configure your Prismic CMS environment variables and publish content
          to see the full site.
        </p>
      </section>
    );
  }

  return <SliceZone slices={home.data.slices} components={components} />;
}
