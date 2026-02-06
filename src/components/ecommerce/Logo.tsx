"use client";

import { useTheme } from "@/context/ThemeContext";
import { useMemo } from "react";

export default function Logo() {
  const { theme } = useTheme();

  const logoSrc = useMemo(
    () =>
      theme === "dark"
        ? "/images/logo-dark1.png"
        : "/images/logo-light.png",
    [theme]
  );

  return (
    <div className="relative w-40 h-12">
      <img
        src={logoSrc}
        alt="I&M Bank logo"
        className="w-full h-full object-contain"
        loading="eager"
      />
    </div>
  );
}
