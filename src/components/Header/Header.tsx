"use client";

import { useState, useEffect } from "react";
import {
  FaGithub,
  FaLinkedin,
  FaTimes,
  FaAlignJustify,
  FaRegEnvelope,
} from "react-icons/fa";
import { Button } from "../ui/Button";
import { ThemeToggle } from "../ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import { urls } from "@/lib/urls";
import { LanguageSwitcher } from "../LanguageSwitcher";
import { useTranslations } from "next-intl";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { activeSection, setActiveSection } = useActiveSection();
  const t = useTranslations("common.nav");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      const headerOffset = 80; // Altura do header fixo
      const elementPosition = element.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const elementId = href.replace("#", "");

    // Atualiza estado ativo imediatamente para feedback visual
    setActiveSection(elementId);
    scrollToSection(elementId);
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: t("home"), href: "#hero" },
    { label: t("about"), href: "#about" },
    { label: t("experience"), href: "#experience" },
    { label: t("projects"), href: "#projects" },
    { label: t("contact"), href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-smooth ${
        isScrolled
          ? "bg-background/90 backdrop-blur-lg shadow-soft border-b border-border/60"
          : "bg-background/60 backdrop-blur-md border-b border-border/30"
      }`}
    >
      <nav className="w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between w-full">
          {/* Logo */}
          <div className="text-xl font-bold tracking-tight text-gradient whitespace-nowrap">Luis Zancanela</div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`transition-smooth font-medium cursor-pointer relative ${
                    isActive
                      ? "text-emerald-800 dark:text-emerald-300 font-semibold"
                      : "text-foreground/85 hover:text-emerald-800 dark:hover:text-emerald-300"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-emerald-700 dark:bg-emerald-300 rounded-full transition-all duration-300"></span>
                  )}
                </a>
              );
            })}
          </div>

          {/* Social Links & Theme Toggle */}
          <div className="hidden lg:flex items-center space-x-4">
            <LanguageSwitcher />
            <ThemeToggle />
            <div className="w-px h-6 bg-border"></div>
            <Button
              variant="ghost"
              size="icon"
              href={urls.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              href={urls.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              href={urls.mailto}
              aria-label="Email"
            >
              <FaRegEnvelope className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <FaTimes className="h-5 w-5" aria-hidden="true" />
            ) : (
              <FaAlignJustify className="h-5 w-5" aria-hidden="true" />
            )}
          </Button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 space-y-4">
            {navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block transition-smooth font-medium cursor-pointer relative ${
                    isActive
                      ? "text-emerald-800 dark:text-emerald-300 font-semibold"
                      : "text-foreground/85 hover:text-emerald-800 dark:hover:text-emerald-300"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-emerald-700 dark:bg-emerald-300 rounded-full transition-all duration-300"></span>
                  )}
                </a>
              );
            })}
            <div className="flex items-center space-x-4 pt-4">
              <LanguageSwitcher />
              <ThemeToggle />
              <div className="w-px h-6 bg-border"></div>
              <Button variant="ghost" size="icon" href={urls.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button variant="ghost" size="icon" href={urls.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin className="h-5 w-5" aria-hidden="true" />
              </Button>
              <Button variant="ghost" size="icon" href={urls.mailto} aria-label="Email">
                <FaRegEnvelope className="h-5 w-5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
