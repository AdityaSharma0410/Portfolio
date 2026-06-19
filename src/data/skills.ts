export interface Skill {
  name: string;
  logo: string;
  category: string;
  level: number; // 1-100
  description: string;
  relatedProjects: string[];
  brandColor: string;
}

export const skillCategories = [
  "Backend & Core",
  "Spring Ecosystem",
  "Database & ORM",
  "DevOps & Tools",
  "Frontend",
];

export const skills: Skill[] = [
  // Backend & Core
  {
    name: "Java",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
    category: "Backend & Core",
    level: 92,
    description:
      "Core language for building robust, type-safe backend services. Extensive experience with Java 17+, streams, concurrency, and modern Java patterns.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#ED8B00",
  },
  // Spring Ecosystem
  {
    name: "Spring Boot",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
    category: "Spring Ecosystem",
    level: 90,
    description:
      "Primary framework for building production-grade microservices. Auto-configuration, embedded servers, and opinionated defaults for rapid development.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#6DB33F",
  },
  {
    name: "Spring MVC",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
    category: "Spring Ecosystem",
    level: 88,
    description:
      "RESTful API development with annotation-driven controllers, request mapping, exception handling, and content negotiation.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#6DB33F",
  },
  {
    name: "Spring Security",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
    category: "Spring Ecosystem",
    level: 85,
    description:
      "Authentication & authorization using JWT, OAuth2, security filter chains, role-based access control, and CSRF protection.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#6DB33F",
  },
  {
    name: "Spring Cloud",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
    category: "Spring Ecosystem",
    level: 82,
    description:
      "Distributed system patterns including service discovery (Eureka), API gateway, circuit breakers, config server, and load balancing.",
    relatedProjects: ["Gigsly"],
    brandColor: "#6DB33F",
  },
  {
    name: "Spring WebFlux",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
    category: "Spring Ecosystem",
    level: 75,
    description:
      "Reactive, non-blocking programming for high-throughput services using Project Reactor, Mono/Flux, and WebClient.",
    relatedProjects: ["Gigsly"],
    brandColor: "#6DB33F",
  },
  // Database & ORM
  {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
    category: "Database & ORM",
    level: 88,
    description:
      "Advanced relational database management including complex queries, indexing strategies, migrations, and performance tuning.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#4169E1",
  },
  {
    name: "JPA / Hibernate",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/hibernate/hibernate-original.svg",
    category: "Database & ORM",
    level: 85,
    description:
      "Object-relational mapping with entity relationships, JPQL, criteria queries, caching strategies, and lazy/eager loading optimization.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#BCAE79",
  },
  // DevOps & Tools
  {
    name: "Docker",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
    category: "DevOps & Tools",
    level: 85,
    description:
      "Containerization of microservices using multi-stage builds, Docker Compose orchestration, networking, and volume management.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#2496ED",
  },
  {
    name: "Git",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
    category: "DevOps & Tools",
    level: 90,
    description:
      "Version control with branching strategies, pull requests, rebasing, conflict resolution, and collaborative workflows.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#F05032",
  },
  {
    name: "GitHub",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
    category: "DevOps & Tools",
    level: 90,
    description:
      "Project hosting, CI/CD pipelines, issue tracking, code reviews, and open-source collaboration workflows.",
    relatedProjects: ["Gigsly", "EventSphere"],
    brandColor: "#181717",
  },
  // Frontend
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    category: "Frontend",
    level: 72,
    description:
      "Component-based UI development with hooks, state management, routing, and integration with Spring Boot REST APIs.",
    relatedProjects: ["EventSphere"],
    brandColor: "#61DAFB",
  },
  {
    name: "TypeScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
    category: "Frontend",
    level: 70,
    description:
      "Type-safe JavaScript development with interfaces, generics, type guards, and strict compilation for frontend applications.",
    relatedProjects: ["EventSphere"],
    brandColor: "#3178C6",
  },
];
