import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section data-tone="lilac" className="tone-lilac">
      <div className="wrap flex min-h-[70svh] flex-col justify-center py-20">
        <h1 className="display text-5xl sm:text-8xl">This page isn&apos;t in the inventory.</h1>
        <p className="mt-8 max-w-xl text-xl">The address may have changed, or it never existed.</p>
        <ArrowLink href="/" arrow="right" className="mt-6 self-start text-lg">
          Back to the homepage
        </ArrowLink>
      </div>
    </section>
  );
}
