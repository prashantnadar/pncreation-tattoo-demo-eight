import { m, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { AboutSection, GallerySection, ServicesSection } from "../components/Sections";

export function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="mx-auto grid min-h-[calc(100svh-81px)] max-w-7xl items-center gap-8 px-5 py-14 sm:px-8 md:grid-cols-[0.95fr_1.05fr] lg:px-12 lg:py-20">
          <m.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65 }}
            className="relative z-10 py-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Tattoo studio · Personal by design</p>
            <h1 className="mt-6 max-w-xl font-display text-6xl font-semibold leading-[0.98] tracking-tight sm:text-7xl lg:text-8xl">
              Your story,
              <br />
              <span className="text-accent">in ink.</span>
            </h1>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/65 sm:text-lg">
              Thoughtful tattoo art, made personal. Start with an idea and let’s make it yours.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/gallery/" className="button-primary">
                Explore the gallery <span aria-hidden="true">→</span>
              </Link>
              <Link to="/services/" className="button-outline">
                What we do
              </Link>
            </div>
          </m.div>
          <m.div
            initial={false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.1 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="absolute -inset-4 border border-accent/20 sm:-inset-6" aria-hidden="true" />
            <img
              src="/images/slider-img.jpg"
              alt="Tattoo artwork from the Scarvve studio"
              width="538"
              height="545"
              fetchPriority="high"
              decoding="async"
              className="relative max-h-[68vh] w-full object-contain"
            />
            <span className="absolute -bottom-5 right-0 font-display text-sm italic text-white/50 sm:-right-8">
              Art that stays with you
            </span>
          </m.div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      </section>
      <ServicesSection compact />
      <AboutSection />
      <GallerySection />
      <section className="bg-accent px-5 py-14 text-center text-white sm:px-8 lg:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Your next idea starts here</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
          Ready to make something personal?
        </h2>
        <Link to="/about/" className="mt-7 inline-flex min-h-12 items-center border border-white/70 px-6 text-sm font-semibold transition-colors hover:bg-white hover:text-teal">
          Get to know us <span className="ml-3" aria-hidden="true">→</span>
        </Link>
      </section>
    </>
  );
}
