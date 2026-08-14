"use client";

import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import ScrollProgress from "@/components/ScrollProgress";
import SmoothScroll from "@/components/SmoothScroll";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { ThemeProvider } from "@/context/ThemeContext";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <ScrollProgress />
      <ThemeSwitcher />
      <div className="site">{children}</div>
    </ThemeProvider>
  );
}
