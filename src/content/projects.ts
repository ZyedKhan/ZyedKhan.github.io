// Public-safe case studies. Client, product and internal project names are intentionally omitted.
export const projects = [
  {
    number: "01",
    title: "Enterprise Data Platform Modernisation",
    category: "Data Architecture · Data Engineering",
    summary: "Modernising a regulated data platform across ingestion, historisation, metadata, lineage, transformation and data quality.",
    role: "Principal-level engineering contribution across platform design, implementation, refactoring and technical direction.",
    challenge: "Multiple source patterns and domain-specific processing requirements needed to operate within a consistent, maintainable data foundation.",
    approach: [
      "Built and evolved ingestion and transformation components for database and file-based sources.",
      "Implemented historisation patterns, including Slowly Changing Dimension Type 2 concepts.",
      "Developed metadata extraction, lineage and data-quality capabilities.",
      "Refactored reusable utilities and performance-sensitive processing paths."
    ],
    impact: [
      "Reported ingestion-time improvement of up to 30% through pipeline and orchestration optimisation.",
      "Reported query-performance improvement of approximately 15% in targeted workloads.",
      "Reported reduction of approximately 25% in execution time for critical reporting workloads.",
      "Reported 40% fewer manual interventions through validation, integrity checks and bad-data handling."
    ],
    technologies: ["Python", "PySpark", "Apache Spark", "AWS", "Airflow", "SQL", "Metadata", "Data Quality"]
  },
  {
    number: "02",
    title: "Multi-Agent AI & Clinical Workflow Automation",
    category: "AI Engineering · Workflow Automation",
    summary: "Applying agent-based patterns and language-model interaction to structured, reviewable workflows in complex clinical environments.",
    role: "Solution design, technical exploration and working implementation across agent workflows and supporting services.",
    challenge: "Users need to translate natural-language intent into structured actions while preserving review, traceability and control.",
    approach: [
      "Decomposed workflow responsibilities into specialised agent tasks.",
      "Explored orchestration, context handling and tool boundaries.",
      "Designed human confirmation points for consequential actions.",
      "Considered privacy, auditability, failure handling and deterministic validation."
    ],
    impact: [
      "Established reusable patterns for extending workflow automation beyond a single use case.",
      "Kept generated outputs subject to validation and human review."
    ],
    technologies: ["Python", "LLM Integration", "Agentic AI", "RAG", "APIs", "Workflow Design"]
  },
  {
    number: "03",
    title: "Real-Time Financial Data Processing",
    category: "Streaming · Financial Systems",
    summary: "A real-time processing system for financial position and reporting workflows, built around reliable event handling and backend services.",
    role: "Backend and data engineering contribution across processing logic, integration and data handling.",
    challenge: "Financial workflows require timely processing, consistent calculations and dependable access to current position data.",
    approach: [
      "Worked with event-driven ingestion and stream-processing patterns.",
      "Applied Python services and data validation to processing workflows.",
      "Used caching and database integration where appropriate to support responsive access."
    ],
    impact: [
      "Reported 20% reduction in storage costs through data-model and processing optimisation.",
      "Improved data consistency for real-time position and profitability updates; no latency figure is claimed."
    ],
    technologies: ["Python", "Kafka", "Redis", "SQL", "REST APIs", "Data Validation"]
  },
  {
    number: "04",
    title: "Distributed Reporting Platform",
    category: "Application Engineering · Distributed Systems",
    summary: "A reporting platform combining backend services, data processing and repeatable report-generation workflows.",
    role: "Application and backend engineering contribution across data handling and reporting components.",
    challenge: "Reporting workloads needed to process data consistently and support repeatable delivery across different use cases.",
    approach: [
      "Developed backend processing and reporting components.",
      "Worked with relational data stores and integration patterns.",
      "Improved reusable processing paths and supported containerised delivery patterns."
    ],
    impact: [
      "Reported 60% reduction in manual reporting effort through end-to-end report-generation automation."
    ],
    technologies: ["Python", "SQL", "PostgreSQL", "Docker", "REST APIs", "Distributed Processing"]
  }
] as const;

export const featuredProjects = projects.slice(0, 2);
