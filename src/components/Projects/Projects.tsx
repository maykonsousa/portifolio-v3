"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "../ui/Button";
import { FiGithub } from "react-icons/fi";
import type { GithubProjectEnriched } from "@/app/api/github/route";
import { chunkItems, getCarouselLayout } from "./Projects.helpers";
import { ProjectsEbooksSection } from "./ProjectsEbooksSection";
import { ProjectsFeaturedSection } from "./ProjectsFeaturedSection";
import { ProjectsGithubSection } from "./ProjectsGithubSection";
import type { CarouselLayout, EbookItem, FeaturedProject } from "./Projects.types";
import { useTranslations } from "next-intl";

export const Projects = () => {
  const GITHUB_USERNAME = "didifive";
  const t = useTranslations("projects");
  const javaVersionsTags = t.raw("ebooks.items.javaVersions.tags") as string[];
  const kubernetesTags = t.raw("ebooks.items.kubernetes.tags") as string[];
  const apacheCamelTags = t.raw("ebooks.items.apacheCamel.tags") as string[];
  const [projects, setProjects] = useState<GithubProjectEnriched[]>([]);
  const [ebooks] = useState<EbookItem[]>([
    {
      id: "ebook-java-versions",
      title: t("ebooks.items.javaVersions.title"),
      description: t("ebooks.items.javaVersions.description"),
      pdfUrl: "https://github.com/didifive/ebook-com-ia/blob/feature/java-versions/ebook-Java-Bushido.pdf",
      imageUrl: "/ebooks/ebook-Java-Bushido.png",
      publicationUrl: "https://www.linkedin.com/posts/luis-zancanela_ebook-java-bushido-do-java-8-ao-25-ugcPost-7460482597991833600-0gqe",
      tags: javaVersionsTags,
      publishedAt: "2026-05-14",
    },
    {
      id: "ebook-kubernetes",
      title: t("ebooks.items.kubernetes.title"),
      description: t("ebooks.items.kubernetes.description"),
      pdfUrl: "https://github.com/didifive/ebook-com-ia/blob/kubernetes/ebook-A-Empresa-Dos-Deploys-Infinitos.pdf",
      imageUrl: "/ebooks/ebook-A-Empresa-Dos-Deploys-Infinitos.png",
      publicationUrl: "https://www.linkedin.com/posts/luis-zancanela_ebook-a-empresa-dos-deploys-infinitos-ugcPost-7456528397234667520-M8Z6",
      tags: kubernetesTags,
      publishedAt: "2026-05-04",
    },
    {
      id: "ebook-apache-camel",
      title: t("ebooks.items.apacheCamel.title"),
      description: t("ebooks.items.apacheCamel.description"),
      pdfUrl: "https://github.com/didifive/ebook-com-ia/blob/main/ebook-O-Despertar-do-Guerreiro-Java.pdf",
      imageUrl: "/ebooks/ebook-O-Despertar-do-Guerreiro-Java.png",
      publicationUrl: "https://www.linkedin.com/posts/luis-zancanela_ebook-o-despertar-do-guerreiro-java-activity-7337951881333256193-kBKw",
      tags: apacheCamelTags,
      publishedAt: "2025-06-09",
    },
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [carouselLayout, setCarouselLayout] = useState<CarouselLayout>({
    featuredItemsPerPage: 1,
    githubItemsPerPage: 1,
  });
  const [featuredCurrentPage, setFeaturedCurrentPage] = useState(0);
  const [githubCurrentPage, setGithubCurrentPage] = useState(0);
  const [ebookCurrentPage, setEbookCurrentPage] = useState(0);
  const featuredCarouselRef = useRef<HTMLDivElement>(null);
  const githubCarouselRef = useRef<HTMLDivElement>(null);
  const ebookCarouselRef = useRef<HTMLDivElement>(null);

  const publishedEbooks = useMemo(
    () =>
      ebooks.filter((ebook) => Boolean(ebook.publishedAt?.trim()) && Boolean(ebook.publicationUrl?.trim())),
    [ebooks]
  );

  const featuredProjects = useMemo<FeaturedProject[]>(
    () => [
      {
        id: "quickcup-api",
        title: t("highlighted.items.quickcupApi.title"),
        description: t("highlighted.items.quickcupApi.description"),
        problem: t("highlighted.items.quickcupApi.problem"),
        architecture: t("highlighted.items.quickcupApi.architecture"),
        stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "Flyway", "Docker", "JaCoCo"],
        image: "/projects/quickcup-api.png",
        repoUrl: "https://github.com/didifive/quickcup-api",
        badge: "Java Back-End · API",
        category: "featured",
        backgroundColor: "#0B131E",
        publishedAt: "2024-11-25",
        updatedAt: "2024-11-25",
      },
      {
        id: "async-payments-api",
        title: t("highlighted.items.asyncPaymentsApi.title"),
        description: t("highlighted.items.asyncPaymentsApi.description"),
        problem: t("highlighted.items.asyncPaymentsApi.problem"),
        architecture: t("highlighted.items.asyncPaymentsApi.architecture"),
        stack: ["Java", "Spring Boot", "AWS SQS", "Gradle", "REST API", "JUnit 5"],
        image: "/projects/async-payments-api.png",
        repoUrl: "https://github.com/didifive/desafio-san-zancanela",
        badge: "Java · Cloud & Mensageria",
        category: "featured",
        backgroundColor: "#071318",
        publishedAt: "2024-09-06",
        updatedAt: "2024-09-06",
      },
      {
        id: "legisvisao",
        title: t("highlighted.items.legisvisao.title"),
        description: t("highlighted.items.legisvisao.description"),
        problem: t("highlighted.items.legisvisao.problem"),
        architecture: t("highlighted.items.legisvisao.architecture"),
        stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Gemini", "Vitest"],
        image: "/projects/legisvisao.png",
        href: "https://legisvisao.com.br",
        repoUrl: "https://github.com/didifive/legisvisao",
        badge: "Civic Tech · Local-First",
        category: "featured",
        backgroundColor: "#022C22",
        publishedAt: "2026-08-17",
        updatedAt: "2026-08-21",
      },
      {
        id: "vetor-pessoal",
        title: t("highlighted.items.vetorPessoal.title"),
        description: t("highlighted.items.vetorPessoal.description"),
        problem: t("highlighted.items.vetorPessoal.problem"),
        architecture: t("highlighted.items.vetorPessoal.architecture"),
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        image: "/projects/vetor-pessoal.png",
        href: "https://vetorpessoal.com.br",
        badge: "Web App",
        category: "featured",
        backgroundColor: "#0F1620",
        publishedAt: "2026-01-15",
        updatedAt: "2026-08-20",
      },
      {
        id: "festometria",
        title: t("highlighted.items.festometria.title"),
        description: t("highlighted.items.festometria.description"),
        problem: t("highlighted.items.festometria.problem"),
        architecture: t("highlighted.items.festometria.architecture"),
        stack: ["Next.js", "TypeScript", "Tailwind CSS"],
        image: "/projects/festometria.png",
        href: "https://www.festometria.com.br",
        badge: "Web App",
        category: "featured",
        backgroundColor: "#E8542F",
        publishedAt: "2026-09-27",
        updatedAt: "2026-09-27",
      },
      {
        id: "pubMecha",
        title: t("highlighted.items.pubMecha.title"),
        description: t("highlighted.items.pubMecha.description"),
        problem: t("highlighted.items.pubMecha.problem"),
        architecture: t("highlighted.items.pubMecha.architecture"),
        stack: ["Next.js", "TypeScript", "Local-First"],
        image: "/projects/pubmecha.png",
        href: "https://www.pubmecha.com.br",
        badge: "Web App",
        category: "featured",
        backgroundColor: "#0B0F17",
        publishedAt: "2026-09-06",
        updatedAt: "2026-09-10",
      },
      {
        id: "jungle-ir",
        title: t("highlighted.items.jungleIr.title"),
        description: t("highlighted.items.jungleIr.description"),
        stack: ["React", "Redux", "JavaScript"],
        image: "/projects/jungle-ir.jpeg",
        href: "https://jungle-ir.zancanela.dev.br",
        repoUrl: "https://github.com/didifive/jungle-game-react",
        badge: "Estudo",
        category: "study",
        backgroundColor: "#0A3A2A",
        publishedAt: "2026-02-14",
        updatedAt: "2021-10-27",
      },
      {
        id: "genius",
        title: t("highlighted.items.genius.title"),
        description: t("highlighted.items.genius.description"),
        stack: ["JavaScript", "HTML", "CSS"],
        image: "/projects/genius.jpeg",
        href: "https://genius.zancanela.dev.br",
        repoUrl: "https://github.com/didifive/genesis-dio",
        badge: "Estudo",
        category: "study",
        backgroundColor: "#0A3A2A",
        publishedAt: "2026-02-03",
        updatedAt: "2022-02-01",
      },
    ],
    [t]
  );


  useEffect(() => {
    async function fetchProjects() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch("/api/github");
        if (!res.ok) throw new Error("Erro ao buscar projetos do GitHub");
        const data: GithubProjectEnriched[] = await res.json();
        setProjects(data);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Erro desconhecido");
        }
      } finally {
        setLoading(false);
      }
    }

    void fetchProjects();
  }, []);

  useEffect(() => {
    const updateLayout = () => {
      setCarouselLayout(getCarouselLayout(window.innerWidth));
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);

    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const filteredProjects = projects.filter((project) => {
    const name = (project.name || "").toLowerCase();
    const homepage = (project.homepage || "").toLowerCase();
    const html = (project.html_url || "").toLowerCase();

    if (
      name.includes("vetor") ||
      homepage.includes("vetorpessoal") ||
      html.includes("vetorpessoal") ||
      name.includes("legisvisao") ||
      homepage.includes("legisvisao") ||
      html.includes("legisvisao")
    ) {
      return false;
    }

    return true;
  });

  const highlightedMainProjects = useMemo(
    () => featuredProjects.filter((project) => project.category !== "study"),
    [featuredProjects]
  );
  const studyProjects = useMemo(
    () => featuredProjects.filter((project) => project.category === "study"),
    [featuredProjects]
  );

  const featuredPages = useMemo(() => chunkItems(highlightedMainProjects, carouselLayout.featuredItemsPerPage), [highlightedMainProjects, carouselLayout.featuredItemsPerPage]);
  const githubPages = useMemo(() => chunkItems(filteredProjects, carouselLayout.githubItemsPerPage), [filteredProjects, carouselLayout.githubItemsPerPage]);
  const ebookPages = useMemo(
    () => chunkItems(publishedEbooks, carouselLayout.githubItemsPerPage),
    [publishedEbooks, carouselLayout.githubItemsPerPage]
  );

  const goToCarouselPage = (ref: React.RefObject<HTMLDivElement | null>, page: number, behavior: ScrollBehavior = "smooth") => {
    const element = ref.current;
    if (!element) return;

    element.scrollTo({ left: page * element.clientWidth, behavior });
  };

  const handleCarouselScroll = (
    ref: React.RefObject<HTMLDivElement | null>,
    originalPageCount: number,
    setCurrentPage: (page: number) => void
  ) => {
    const element = ref.current;
    if (!element || originalPageCount <= 0) return;

    const pageWidth = element.clientWidth;
    if (!pageWidth) return;

    const rawPage = Math.round(element.scrollLeft / pageWidth);
    const normalizedPage = rawPage % originalPageCount;
    setCurrentPage(normalizedPage);
  };

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground dark:text-white">{t("title")}</h2>
          </div>

          <ProjectsFeaturedSection
            pages={featuredPages}
            studyProjects={studyProjects}
            currentPage={featuredCurrentPage}
            carouselRef={featuredCarouselRef}
            onScroll={() => handleCarouselScroll(featuredCarouselRef, featuredPages.length, setFeaturedCurrentPage)}
            onDotSelect={(page) => goToCarouselPage(featuredCarouselRef, page)}
          />

          <ProjectsEbooksSection
            pages={ebookPages}
            currentPage={ebookCurrentPage}
            carouselRef={ebookCarouselRef}
            onScroll={() => handleCarouselScroll(ebookCarouselRef, ebookPages.length, setEbookCurrentPage)}
            onDotSelect={(page) => goToCarouselPage(ebookCarouselRef, page)}
          />

          <ProjectsGithubSection
            pages={githubPages}
            currentPage={githubCurrentPage}
            carouselRef={githubCarouselRef}
            onScroll={() => handleCarouselScroll(githubCarouselRef, githubPages.length, setGithubCurrentPage)}
            onDotSelect={(page) => goToCarouselPage(githubCarouselRef, page)}
            loading={loading}
            error={error}
            totalProjects={filteredProjects.length}
          />

          <div className="text-center mt-12">
            <p className="text-foreground/80 dark:text-white/90 mb-6">{t("cta")}</p>
            <Button variant="hero" size="lg" href={`https://github.com/${GITHUB_USERNAME}`} target="_blank">
              <FiGithub className="h-5 w-5 mr-2" />
              {t("button")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
