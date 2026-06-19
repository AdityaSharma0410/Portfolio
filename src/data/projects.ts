export interface ProjectService {
  name: string;
  description: string;
  icon: string;
}

export interface ProjectChallenge {
  title: string;
  description: string;
  solution: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  techStack: string[];
  features: string[];
  services: ProjectService[];
  architectureHighlights: string[];
  challenges: ProjectChallenge[];
  roadmap: string[];
  githubUrl?: string;
  liveUrl?: string;
  gradient: string;
  accentColor: string;
  imageUrl: string;
  galleryImages?: string[];
}

export const projects: Project[] = [
  {
    id: "gigsly",
    name: "Gigsly",
    tagline: "A Cloud-Native Freelance Marketplace — Microservices at Scale",
    description:
      "A production-grade freelance marketplace platform built with microservices architecture, featuring service discovery, API gateway, reactive communication, and containerized deployment.",
    longDescription:
      "Gigsly represents the culmination of modern backend engineering principles. Built from the ground up as a distributed system, it features independent microservices communicating through Eureka service discovery and OpenFeign declarative clients. The API Gateway handles routing, rate limiting, and cross-cutting concerns. Spring Security with JWT tokens provides stateless authentication across all services. Each microservice owns its PostgreSQL database, following the database-per-service pattern. The entire system is containerized with Docker and orchestrated using Docker Compose, enabling one-command deployment of the full distributed system.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Cloud",
      "Spring WebFlux",
      "Eureka",
      "OpenFeign",
      "JWT",
      "PostgreSQL",
      "Docker",
    ],
    features: [
      "Microservices Architecture with 6+ independent services",
      "Service Discovery via Netflix Eureka",
      "API Gateway with Spring Cloud Gateway",
      "JWT-based stateless authentication",
      "Reactive service communication with WebFlux",
      "Database-per-service pattern with PostgreSQL",
      "Declarative REST clients with OpenFeign",
      "Docker Compose orchestration",
      "Centralized configuration management",
      "Circuit breaker patterns for fault tolerance",
    ],
    services: [
      {
        name: "API Gateway",
        description:
          "Central entry point handling routing, load balancing, rate limiting, and authentication verification for all incoming requests.",
        icon: "gateway",
      },
      {
        name: "User Service",
        description:
          "Manages user registration, profiles, authentication tokens, and role-based access control across the platform.",
        icon: "user",
      },
      {
        name: "Gig Service",
        description:
          "Handles freelance gig creation, search, categorization, pricing, and lifecycle management with full CRUD operations.",
        icon: "briefcase",
      },
      {
        name: "Order Service",
        description:
          "Processes gig orders, manages order state transitions, handles payments integration, and maintains transaction history.",
        icon: "shopping-cart",
      },
      {
        name: "Notification Service",
        description:
          "Sends real-time notifications via email and in-app channels for order updates, messages, and system events.",
        icon: "bell",
      },
      {
        name: "Review Service",
        description:
          "Manages ratings and reviews for completed orders, calculates seller scores, and provides review analytics.",
        icon: "star",
      },
      {
        name: "Eureka Server",
        description:
          "Service registry enabling dynamic service discovery, health monitoring, and automatic load balancing across instances.",
        icon: "server",
      },
    ],
    architectureHighlights: [
      "Microservices communicate through Eureka-discovered endpoints",
      "API Gateway performs JWT validation before routing",
      "Each service has its own PostgreSQL database instance",
      "OpenFeign provides type-safe inter-service HTTP communication",
      "WebFlux enables non-blocking reactive data streams",
      "Docker Compose defines the complete deployment topology",
      "Health checks ensure service availability monitoring",
      "Centralized logging across distributed services",
    ],
    challenges: [
      {
        title: "Distributed Data Consistency",
        description:
          "Maintaining data consistency across multiple databases owned by different services without distributed transactions.",
        solution:
          "Implemented eventual consistency patterns with event-driven communication and compensating transactions for critical workflows.",
      },
      {
        title: "Service Communication Resilience",
        description:
          "Handling cascading failures when downstream services become unavailable in the microservices mesh.",
        solution:
          "Applied circuit breaker patterns with fallback methods, retry policies, and timeout configurations using Resilience4j.",
      },
      {
        title: "Authentication Across Services",
        description:
          "Propagating user identity and permissions consistently across all microservices without tight coupling.",
        solution:
          "Designed a JWT-based stateless authentication flow where the API Gateway validates tokens and forwards claims as headers.",
      },
    ],
    roadmap: [
      "Implement event-driven architecture with Apache Kafka",
      "Add Kubernetes orchestration for production deployment",
      "Integrate Prometheus + Grafana for observability",
      "Add distributed tracing with Zipkin/Jaeger",
      "Implement CQRS pattern for read-heavy services",
      "Add WebSocket support for real-time messaging",
    ],
    githubUrl: "https://github.com/AdityaSharma0410",
    gradient: "from-sky-600 via-blue-600 to-teal-600",
    accentColor: "#3B7DD8",
    imageUrl: "/images/projects/gigsly.svg",
    galleryImages: [
      "/images/projects/gigsly.svg",
      "/images/projects/gigsly-architecture.svg",
    ],
  },
  {
    id: "eventsphere",
    name: "EventSphere",
    tagline: "Full-Stack Event Management — Seamless Booking Experience",
    description:
      "A comprehensive event management and booking platform with secure authentication, real-time availability, and an intuitive user experience built with Spring Boot and React.",
    longDescription:
      "EventSphere is a full-stack event management platform that streamlines the entire event lifecycle — from creation and discovery to booking and attendance tracking. The backend is powered by Spring Boot with a clean layered architecture (Controller → Service → Repository), secured with Spring Security and JWT authentication. PostgreSQL stores all event, user, and booking data with optimized queries and proper indexing. The React + TypeScript frontend provides a modern, responsive interface with real-time updates. The application features role-based access control, allowing organizers to manage events while attendees can browse, book, and manage their registrations seamlessly.",
    techStack: [
      "Java",
      "Spring Boot",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "JPA / Hibernate",
      "React",
      "TypeScript",
      "Docker",
    ],
    features: [
      "Secure JWT authentication with role-based access",
      "Event CRUD with rich filtering and search",
      "Real-time seat availability tracking",
      "Booking workflow with confirmation system",
      "User dashboard with booking history",
      "Organizer panel for event management",
      "Responsive React TypeScript frontend",
      "RESTful API with comprehensive documentation",
      "Docker containerized deployment",
      "Input validation and error handling",
    ],
    services: [
      {
        name: "Auth Module",
        description:
          "Handles user registration, login, JWT token generation/validation, and role-based access control.",
        icon: "shield",
      },
      {
        name: "Event Module",
        description:
          "Manages event creation, updates, deletion, search, filtering by category/date/location, and availability.",
        icon: "calendar",
      },
      {
        name: "Booking Module",
        description:
          "Processes event bookings, manages seat allocation, handles cancellations, and maintains booking history.",
        icon: "ticket",
      },
      {
        name: "User Module",
        description:
          "Manages user profiles, preferences, booking history, and organizer-specific features.",
        icon: "users",
      },
    ],
    architectureHighlights: [
      "Clean layered architecture: Controller → Service → Repository",
      "Spring Security filter chain with JWT validation",
      "JPA entities with proper relationship mapping",
      "Custom exception handling with global error responses",
      "DTO pattern for API request/response separation",
      "Database migrations with version control",
      "React component architecture with TypeScript type safety",
      "Docker multi-stage build for optimized images",
    ],
    challenges: [
      {
        title: "Concurrent Booking Race Conditions",
        description:
          "Multiple users attempting to book the last available seats simultaneously, leading to overbooking scenarios.",
        solution:
          "Implemented optimistic locking with version fields on seat entities and database-level constraints to prevent double bookings.",
      },
      {
        title: "Secure Token Management",
        description:
          "Ensuring JWT tokens remain secure while maintaining a smooth user experience with proper token refresh flows.",
        solution:
          "Designed a dual-token system with short-lived access tokens and longer-lived refresh tokens with proper rotation policies.",
      },
      {
        title: "Full-Stack Type Safety",
        description:
          "Maintaining consistency between backend API contracts and frontend TypeScript interfaces as the system evolved.",
        solution:
          "Established a shared type definition approach with DTOs mirrored as TypeScript interfaces, validated by integration tests.",
      },
    ],
    roadmap: [
      "Add payment gateway integration (Razorpay/Stripe)",
      "Implement real-time notifications with WebSockets",
      "Add event recommendation engine",
      "Integrate email notifications for bookings",
      "Add social sharing and event discovery features",
      "Implement analytics dashboard for organizers",
    ],
    githubUrl: "https://github.com/AdityaSharma0410",
    gradient: "from-cyan-600 via-sky-600 to-blue-600",
    accentColor: "#0EA5E9",
    imageUrl: "/images/projects/eventsphere.svg",
    galleryImages: [
      "/images/projects/eventsphere.svg",
      "/images/projects/eventsphere-dashboard.svg",
    ],
  },
];
