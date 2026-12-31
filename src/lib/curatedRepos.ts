export const GITHUB_USERNAME = "didifive";

export type CuratedRepo = {
  name: string;
  title: string;
  stack: string[];
};

export const CURATED_REPOS: CuratedRepo[] = [
  {
    name: "desafio-api-java",
    title: "Meu AmigAU! API",
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "JaCoCo", "Swagger"],
  },
  {
    name: "ess-api",
    title: "ESS API",
    stack: ["Java", "Spring Boot", "JUnit 5", "Mockito", "OpenAPI"],
  },
  {
    name: "queue-service-api",
    title: "Queue Service API",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Swagger"],
  },
  {
    name: "peoplehub",
    title: "PeopleHub API",
    stack: ["Java", "Spring Boot", "Flyway", "OpenAPI"],
  },
  {
    name: "taskboard-api",
    title: "Taskboard API",
    stack: ["Java", "Spring Boot", "Docker Compose", "Swagger"],
  },
];

export const repoUrl = (name: string) => `https://github.com/${GITHUB_USERNAME}/${name}`;
