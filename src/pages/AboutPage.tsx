import { AboutSection } from "../components/Sections";

export function AboutPage() {
  return (
    <>
      <section className="bg-ink px-5 py-16 text-center sm:px-8 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">The studio</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-white sm:text-6xl">About Scarvve</h1>
      </section>
      <AboutSection full />
    </>
  );
}
