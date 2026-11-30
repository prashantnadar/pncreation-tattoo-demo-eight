export type SitePage = "home" | "about" | "services" | "gallery";

export const navigation: { label: string; href: string; page: SitePage }[] = [
  { label: "Home", href: "/", page: "home" },
  { label: "About", href: "/about/", page: "about" },
  { label: "Services", href: "/services/", page: "services" },
  { label: "Gallery", href: "/gallery/", page: "gallery" },
];

export function getPageFromPath(path: string): SitePage {
  const normalizedPath = path.replace(/\/+$/, "") || "/";
  return navigation.find((item) => (item.href.replace(/\/+$/, "") || "/") === normalizedPath)?.page ?? "home";
}

export const pageSeo: Record<SitePage, { title: string; description: string; image: string }> = {
  home: {
    title: "Scarvve | Tattoo Studio",
    description:
      "Scarvve is a tattoo studio for considered, personal tattoo art, custom designs, and piercing.",
    image: "/images/slider-img.jpg",
  },
  about: {
    title: "About Scarvve | Tattoo Studio",
    description:
      "Learn about Scarvve, a tattoo studio focused on thoughtful design and making every piece personal.",
    image: "/images/about-img.jpg",
  },
  services: {
    title: "Tattoo Services | Scarvve",
    description: "Explore Scarvve's tattooing, piercing, and custom tattoo design services.",
    image: "/images/s1.png",
  },
  gallery: {
    title: "Tattoo Gallery | Scarvve",
    description: "Browse selected tattoo artwork from the Scarvve studio gallery.",
    image: "/images/g1.jpg",
  },
};

export const studio = {
  name: "Scarvve",
  description:
    "A space for considered tattoo art, thoughtful design, and personal expression.",
  year: new Date().getFullYear(),
};

export const services = [
  {
    title: "Tattooing",
    image: "/images/s1.png",
    description:
      "Thoughtful tattoo work shaped around your idea, your story, and the way you want to wear it.",
  },
  {
    title: "Piercing",
    image: "/images/s2.png",
    description:
      "A considered approach to personal style, with care and attention at every step.",
  },
  {
    title: "Custom design",
    image: "/images/s3.png",
    description:
      "From a first sketch to a finished concept, bring your idea to life with a personal design.",
  },
];

export const galleryImages = [
  { src: "/images/g1.jpg", alt: "Tattoo artwork, gallery piece one", width: 600, height: 375 },
  { src: "/images/g2.jpg", alt: "Tattoo artwork, gallery piece two", width: 300, height: 375 },
  { src: "/images/g3.jpg", alt: "Tattoo artwork, gallery piece three", width: 300, height: 375 },
  { src: "/images/g4.jpg", alt: "Tattoo artwork, gallery piece four", width: 300, height: 375 },
  { src: "/images/g5.jpg", alt: "Tattoo artwork, gallery piece five", width: 300, height: 375 },
  { src: "/images/g6.jpg", alt: "Tattoo artwork, gallery piece six", width: 600, height: 375 },
];
