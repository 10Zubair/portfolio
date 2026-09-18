"use client";

import dynamic from "next/dynamic";

const SectionSkeleton = () => (
  <div aria-hidden className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
    <div className="flex flex-col gap-4">
      <div className="h-3 w-24 animate-pulse rounded-full bg-white/5" />
      <div className="h-10 w-2/3 animate-pulse rounded-lg bg-white/5 lg:h-14" />
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="h-48 animate-pulse rounded-xl bg-white/5" />
        <div className="h-48 animate-pulse rounded-xl bg-white/5" />
        <div className="h-48 animate-pulse rounded-xl bg-white/5" />
      </div>
    </div>
  </div>
);

const About = dynamic(() => import("./about").then((m) => m.About), { loading: SectionSkeleton });
const TechStack = dynamic(() => import("./tech-stack").then((m) => m.TechStack), {
  loading: SectionSkeleton,
});
const Experience = dynamic(() => import("./experience").then((m) => m.Experience), {
  loading: SectionSkeleton,
});
const Projects = dynamic(() => import("./projects").then((m) => m.Projects), {
  loading: SectionSkeleton,
});
const Blog = dynamic(() => import("./blog").then((m) => m.Blog), { loading: SectionSkeleton });
const Contact = dynamic(() => import("./contact").then((m) => m.Contact), {
  loading: SectionSkeleton,
});

export function LazySections() {
  return (
    <>
      <About />
      <TechStack />
      <Experience />
      <Projects />
      <Blog />
      <Contact />
    </>
  );
}
