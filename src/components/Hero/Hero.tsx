"use client";

import Image from "next/image";
import { Button } from "../ui/Button";
import { FiArrowDown, FiMail } from "react-icons/fi";
import { handleNavClick, getYearsOfExperienceIT, getYearsOfExperienceDev } from "@/lib/utils";
import { useTranslations } from "next-intl";

export const Hero = () => {
  const yearsIT = getYearsOfExperienceIT();
  const yearsDev = getYearsOfExperienceDev();
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-subtle pt-20 pb-10"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-10 dark:opacity-15"
        style={{
          backgroundImage: `url(/hero-bg.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Architectural emerald atmosphere overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-emerald-50/75 via-background/85 to-background dark:from-neutral-900/45 dark:via-background/85 dark:to-background" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[28rem] w-[28rem] rounded-full bg-emerald-500/10 dark:bg-emerald-400/8 blur-3xl"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-6 flex justify-center">
            <div className="relative w-32 h-32 md:w-48 md:h-48 lg:w-52 lg:h-52">
              <Image
                src="/avatar-img.png"
                alt="Luis Zancanela"
                fill
                sizes="(max-width: 768px) 128px, (max-width: 1024px) 192px, 208px"
                className="rounded-full shadow-glow ring-4 ring-emerald-700/15 dark:ring-emerald-400/25 object-cover"
                priority
              />
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-5xl 2xl:text-7xl font-bold tracking-tight mb-4 text-foreground">
            {t("name")}
          </h1>

          <div className="mb-6 flex justify-center">
            <span className="bg-primary text-primary-foreground border border-emerald-400/20 px-6 py-2 rounded-full font-semibold text-base md:text-lg shadow-medium">
              {t("badge")}
            </span>
          </div>

          <p className="text-base md:text-lg lg:text-xl xl:text-xl 2xl:text-2xl font-medium text-foreground/90 mb-3 max-w-3xl mx-auto leading-relaxed">
            {t("title")}
          </p>

          <p className="text-sm md:text-base text-emerald-800 dark:text-emerald-300 font-medium mb-4 max-w-3xl mx-auto leading-relaxed">
            {t("subtitle")}
          </p>

          <p className="text-sm md:text-base text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            {t("description", { years: yearsDev })}
          </p>

          {/* Experience Stats */}
          <div className="mb-8 flex flex-wrap justify-center gap-8 text-sm">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold font-mono text-emerald-800 dark:text-emerald-300">
                {t("stats.it", { years: yearsIT })}
              </span>
              <span className="text-muted-foreground">
                {t("stats.itLabel")}
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold font-mono text-emerald-800 dark:text-emerald-300">
                {t("stats.dev", { years: yearsDev })}
              </span>
              <span className="text-muted-foreground">
                {t("stats.devLabel")}
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold font-mono text-emerald-800 dark:text-emerald-300">
                SDD + IA
              </span>
              <span className="text-muted-foreground">
                {t("stats.endToEnd")}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              variant="hero"
              size="xl"
              className="font-semibold"
              href="#projects"
            >
              {t("ctaProjects")}
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="font-semibold"
              href="#contact"
            >
              <FiMail className="h-5 w-5" />
              {t("cta")}
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="flex flex-col items-center">
            <span className="text-muted-foreground text-sm mb-2">
              {t("scroll")}
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("scroll")}
              className="animate-bounce"
              onClick={(e: React.MouseEvent<HTMLButtonElement>) =>
                handleNavClick(e, "#about")
              }
            >
              <FiArrowDown className="h-5 w-5 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
