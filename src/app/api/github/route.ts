import { NextResponse } from "next/server";

type GithubRepoApi = {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  languages_url: string;
  fork: boolean;
};

export type GithubProjectEnriched = {
  id: number;
  name: string;
  html_url: string;
  homepage: string | null;
  description: string;
  stargazers_count: number;
  forks_count: number;
  languages_url: string;
  languages: string[];
  topics: string[];
  fork: boolean;
};

const CURATED_REPOS: ReadonlyArray<{ name: string; description: string }> = [
  {
    name: "ess-api",
    description:
      "API REST em Java/Spring Boot para gestão escolar (estudantes, cursos, turmas, matrículas e notas) com 30+ testes (JUnit 5, Mockito, MockMvc) e OpenAPI.",
  },
  {
    name: "desafio-api-java",
    description:
      "Meu AmigAU! API REST em Java/Spring Boot com autenticação JWT, Spring Security, cobertura JaCoCo, 50+ testes automatizados e documentação OpenAPI 3.",
  },
  {
    name: "queue-service-api",
    description:
      "API REST em Java/Spring Boot e PostgreSQL para controle de senhas e filas de atendimento multi-departamentos com documentação Swagger.",
  },
  {
    name: "peoplehub",
    description:
      "API REST em Java/Spring Boot para cadastro de pessoas e endereços com Flyway, OpenAPI 3 e cobertura de testes.",
  },
  {
    name: "taskboard-api",
    description:
      "API REST em Java/Spring Boot para gerenciamento de board de tarefas com Docker Compose e Swagger UI.",
  },
];

let cachedData: GithubProjectEnriched[] | null = null;
let lastFetch = 0;
const CACHE_TTL = 10 * 60 * 1000;

export async function GET() {
  const now = Date.now();
  if (cachedData && now - lastFetch < CACHE_TTL) {
    return NextResponse.json(cachedData);
  }

  const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
  const username = "didifive";
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };
  if (GITHUB_TOKEN) {
    headers.Authorization = `token ${GITHUB_TOKEN}`;
  }

  const enrichedProjects = await Promise.all(
    CURATED_REPOS.map(async (curated, index) => {
      const fallback: GithubProjectEnriched = {
        id: index + 1,
        name: curated.name,
        html_url: `https://github.com/${username}/${curated.name}`,
        homepage: null,
        description: curated.description,
        stargazers_count: 0,
        forks_count: 0,
        languages_url: "",
        languages: ["Java"],
        topics: [],
        fork: false,
      };

      try {
        const repoRes = await fetch(
          `https://api.github.com/repos/${username}/${curated.name}`,
          { headers }
        );
        if (!repoRes.ok) return fallback;

        const repo: GithubRepoApi = await repoRes.json();

        let languages: string[] = [];
        try {
          const langRes = await fetch(repo.languages_url, { headers });
          if (langRes.ok) {
            const langData = await langRes.json();
            languages = Object.keys(langData);
          }
        } catch {}

        let topics: string[] = [];
        try {
          const topicRes = await fetch(
            `https://api.github.com/repos/${username}/${curated.name}/topics`,
            { headers }
          );
          if (topicRes.ok) {
            const topicData = await topicRes.json();
            topics = topicData.names || [];
          }
        } catch {}

        return {
          id: repo.id,
          name: repo.name,
          html_url: repo.html_url,
          homepage: repo.homepage,
          description: curated.description || repo.description || "",
          stargazers_count: repo.stargazers_count,
          forks_count: repo.forks_count,
          languages_url: repo.languages_url,
          languages,
          topics,
          fork: repo.fork,
        };
      } catch {
        return fallback;
      }
    })
  );

  cachedData = enrichedProjects;
  lastFetch = now;

  return NextResponse.json(enrichedProjects);
}
