import { LazyMotion, domAnimation } from "framer-motion";
import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteShell } from "./components/SiteShell";
import { getPageFromPath, pageSeo } from "./data/site";
import { AboutPage } from "./pages/AboutPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";

export function App() {
  const { pathname } = useLocation();
  const seo = pageSeo[getPageFromPath(pathname)];

  useEffect(() => {
    document.title = seo.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", seo.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", seo.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", seo.description);
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", seo.image);
  }, [seo]);

  return (
    <LazyMotion features={domAnimation}>
      <Routes>
        <Route element={<SiteShell />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </LazyMotion>
  );
}
