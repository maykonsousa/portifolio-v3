import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { Button } from "../ui/Button";
import { FaMoon, FaSun } from "react-icons/fa";

export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations("common.themeToggle");
  const isDarkTheme = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={t("label")}
      onClick={() => setTheme(isDarkTheme ? "light" : "dark")}
      className="w-9 h-9 transition-smooth hover:bg-accent"
    >
      <FaMoon className="h-4 w-4 transition-smooth dark:hidden" aria-hidden="true" />
      <FaSun className="hidden h-4 w-4 transition-smooth dark:block" aria-hidden="true" />
      <span className="sr-only">{t("label")}</span>
    </Button>
  );
};
