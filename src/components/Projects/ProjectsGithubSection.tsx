import type { RefObject } from "react";
import { Button } from "../ui/Button";
import { Card, CardContent } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { FiGithub } from "react-icons/fi";
import { ProjectsCarouselDots } from "./ProjectsCarouselDots";
import { repoUrl, type CuratedRepo } from "@/lib/curatedRepos";
import { useTranslations } from "next-intl";

type ProjectsGithubSectionProps = {
  pages: CuratedRepo[][];
  currentPage: number;
  carouselRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
  onDotSelect: (page: number) => void;
  totalProjects: number;
};

function GithubProjectCard({ project, emoji }: Readonly<{ project: CuratedRepo; emoji: string }>) {
  const t = useTranslations("projects.github");

  return (
    <Card className="shadow-soft hover:shadow-medium transition-smooth group flex flex-col h-full w-full min-w-0">
      <CardContent className="p-6 flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl" aria-hidden="true">{emoji}</div>
          <Button
            variant="ghost"
            size="icon"
            href={repoUrl(project.name)}
            target="_blank"
            aria-label={t("repoAriaLabel", { name: project.title })}
          >
            <FiGithub className="h-4 w-4 text-foreground/70 dark:text-white/80" aria-hidden="true" />
          </Button>
        </div>
        <h4 className="font-semibold mb-2 text-foreground dark:text-white">{project.title}</h4>
        <p className="text-foreground/80 dark:text-white/90 text-sm mb-4 leading-relaxed flex-1">
          {t(`items.${project.name}`)}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function ProjectsGithubSection({
  pages,
  currentPage,
  carouselRef,
  onScroll,
  onDotSelect,
  totalProjects,
}: Readonly<ProjectsGithubSectionProps>) {
  const t = useTranslations("projects");
  const emojis = ["💻", "🛠️", "📦", "🚀", "🔧", "🌐"];

  return (
    <div className="mt-16 mb-8">
      <h3 className="text-2xl font-semibold mb-4 text-foreground dark:text-white">{t("github.title")}</h3>
      <p className="text-foreground/80 dark:text-white/90 mb-3 text-lg max-w-2xl">
        {t("github.description", { totalProjects })}
      </p>

      <div
        ref={carouselRef}
        onScroll={onScroll}
        className="flex gap-0 overflow-x-auto overflow-y-hidden pb-3 pr-2 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {pages.map((page) => (
          <div key={`github-page-${page.map((p) => p.name).join("-")}`} className="w-full shrink-0 flex-none snap-start">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {page.map((project, idx) => (
                <GithubProjectCard key={project.name} project={project} emoji={emojis[idx % emojis.length]} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <ProjectsCarouselDots pageCount={pages.length} currentPage={currentPage} onSelect={onDotSelect} ariaLabelPrefix="projetos GitHub" />
    </div>
  );
}
