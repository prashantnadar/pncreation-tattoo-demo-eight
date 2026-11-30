import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { galleryImages, services } from "../data/site";
import { MotionSection } from "./MotionSection";

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">{eyebrow}</p>
      <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-5 text-base leading-7 text-white/60">{description}</p>}
    </div>
  );
}

export function ServicesSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className="bg-paper px-5 py-20 text-ink sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <MotionSection>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal">Our craft</p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">What we do</h2>
          <p className="mt-4 max-w-xl leading-7 text-ink/65">
            Personal art, considered from the first conversation through to the final detail.
          </p>
        </MotionSection>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <MotionSection key={service.title} delay={index * 0.08}>
              <article className="h-full border border-ink/10 bg-white p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-9">
                <img
                  src={service.image}
                  alt=""
                  width="512"
                  height="512"
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 object-contain"
                />
                <h3 className="mt-8 font-display text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{service.description}</p>
              </article>
            </MotionSection>
          ))}
        </div>
        {!compact && (
          <p className="mt-8 text-sm text-ink/55">
            Every project is different. Start with an idea and build from there.
          </p>
        )}
      </div>
    </section>
  );
}

export function AboutSection({ full = false }: { full?: boolean }) {
  return (
    <section className="bg-[#171a18] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 lg:gap-20">
        <MotionSection className="order-2 md:order-1">
          <img
            src="/images/about-img.jpg"
            alt="Artist preparing a tattoo design in the studio"
            width="537"
            height="545"
            loading="lazy"
            decoding="async"
            className="mx-auto max-h-[34rem] w-full object-contain"
          />
        </MotionSection>
        <MotionSection className="order-1 md:order-2">
          <SectionHeading
            eyebrow="A little about us"
            title="Good tattoos start with a good conversation."
          />
          <p className="mt-6 text-base leading-8 text-white/65">
            A tattoo can be a quiet reminder, a bold statement, or simply something you love. We
            believe the best work starts by listening, then shaping an idea into a design that feels
            unmistakably yours.
          </p>
          {full && (
            <p className="mt-4 text-base leading-8 text-white/65">
              From the first sketch to the finished piece, our focus is on thoughtful detail,
              creative collaboration, and making space for your own point of view.
            </p>
          )}
          {!full && (
            <Link to="/about/" className="button-primary mt-8">
              More about Scarvve <span aria-hidden="true">→</span>
            </Link>
          )}
        </MotionSection>
      </div>
    </section>
  );
}

function GalleryLightbox({
  selectedIndex,
  onClose,
  onChange,
}: {
  selectedIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onChange((selectedIndex + 1) % galleryImages.length);
      if (event.key === "ArrowLeft") onChange((selectedIndex - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, onChange, onClose]);

  return (
    <AnimatePresence>
      {selectedIndex !== null && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label="Tattoo artwork preview"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduceMotion ? undefined : { opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5"
          onClick={onClose}
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={onClose}
            className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-2xl text-white hover:bg-white/10"
          >
            ×
          </button>
          <img
            src={galleryImages[selectedIndex].src}
            alt={galleryImages[selectedIndex].alt}
            className="max-h-[85vh] max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </m.div>
      )}
    </AnimatePresence>
  );
}

export function GallerySection({ full = false }: { full?: boolean }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const images = full ? galleryImages : galleryImages.slice(0, 6);

  return (
    <section className="bg-ink px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <MotionSection>
          <SectionHeading
            eyebrow="Selected work"
            title={full ? "A closer look." : "Made to mean something."}
            description="A selection of artwork from the Scarvve gallery."
            centered
          />
        </MotionSection>
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
          {images.map((image, index) => (
            <MotionSection key={image.src} delay={index * 0.04}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image: ${image.alt}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden bg-white/5 text-left"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white">View artwork</span>
                </span>
              </button>
            </MotionSection>
          ))}
        </div>
        {!full && (
          <div className="mt-10 text-center">
            <Link to="/gallery/" className="button-outline">
              View full gallery <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
      <GalleryLightbox
        selectedIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onChange={setSelectedIndex}
      />
    </section>
  );
}
