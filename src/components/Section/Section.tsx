import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  id?: string;
}

export const Section = ({
  children,
  className = "",
  fullWidth = false,
  id,
}: SectionProps) => {
  const baseClasses = fullWidth
    ? "w-full"
    : "container mx-auto px-4 sm:px-6 lg:px-8";

  return (
    <section id={id} className={`${baseClasses} ${className}`}>
      {children}
    </section>
  );
};

export const SectionDivider = () => (
  <div aria-hidden="true" className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="h-px w-full bg-linear-to-r from-transparent via-emerald-700/20 to-transparent dark:via-emerald-400/25" />
  </div>
);
