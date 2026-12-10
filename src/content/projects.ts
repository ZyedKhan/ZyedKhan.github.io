// Project descriptions are based on the supplied November 2026 resume and project profile.
// Client and internal product identifiers are omitted for public confidentiality.
export const projects = [
  {
    number: "01",
    title: "Enterprise Data Platform Modernisation",
    category: "Saama Technologies · 2023–2026",
    summary: "Enterprise platform work spanning multi-source ingestion, clinical and operational data processing, metadata, historisation, governance and performance optimisation.",
    role: "Principal Software Engineer / Lead Big Data Engineer",
    challenge: "Unify ingestion and transformation patterns across file, database, API and Kafka sources while supporting large, customer-segmented clinical and operational datasets.",
    approach: [
      "Built ingestion paths for S3/SFTP files, Oracle, Redshift and PostgreSQL databases, APIs and Kafka-based streams.",
      "Developed RAW ingestion, historisation, lineage and metadata-capture capabilities.",
      "Worked on transformation layers aligned with SPDM, USDM and CDM standards.",
      "Re-engineered data quality frameworks and fine-grained access controls for blinded and unblinded datasets.",
      "Contributed to ML-assisted schema identification and metadata mapping."
    ],
    impact: [
      "Reported 25% reduction in execution time for critical reporting workloads.",
      "Reported 15% faster query performance following codebase modernisation.",
      "Owned and evolved critical platform components and supported technical direction, reviews and mentoring."
    ],
    technologies: ["Python", "PySpark", "Apache Spark", "Airflow", "Kafka", "AWS", "Redshift", "Oracle", "PostgreSQL"]
  },
  {
    number: "02",
    title: "Enterprise Clinical Data Platform",
    category: "Saama Technologies · 2020–2023",
    summary: "Clinical and operational data integration platform supporting multi-terabyte trial datasets and downstream analytics.",
    role: "Software Engineer",
    challenge: "Ingest and validate clinical and operational data from file and database sources while preserving data integrity and historical context.",
    approach: [
      "Built Python, PySpark and Airflow ETL/ELT workflows for clinical and operational trial data.",
      "Implemented AWS S3 ingestion with integrity validation and bad-data quarantine.",
      "Established data-lake processing for structured and unstructured datasets.",
      "Implemented SCD Type II historisation and supported lineage and metadata capture.",
      "Applied OAuth authentication and encryption controls to ingestion and internal APIs."
    ],
    impact: [
      "Reported 30% reduction in end-to-end ingestion time.",
      "Reported 40% reduction in manual intervention through validation and bad-data handling."
    ],
    technologies: ["Python", "PySpark", "Apache Spark", "Airflow", "AWS S3", "SQL", "OAuth", "SCD Type II"]
  },
  {
    number: "03",
    title: "Configurable API Ingestion Platform",
    category: "Saama Technologies · 2021–2023",
    summary: "Configurable API ingestion platform for clinical and operational data, with dynamic orchestration and reusable ingestion logic.",
    role: "Software Engineer",
    challenge: "Support onboarding of API data sources through repeatable, secure and scalable ingestion workflows.",
    approach: [
      "Developed API-driven ingestion pipelines.",
      "Created config-driven dynamic Airflow DAG generation.",
      "Used Kubernetes-backed execution for distributed orchestration.",
      "Refactored common ingestion logic into reusable utilities and added automated pipeline testing."
    ],
    impact: ["Improved repeatability of API source onboarding and strengthened release and pipeline-test reliability."],
    technologies: ["Python", "REST APIs", "Apache Airflow", "Kubernetes", "AWS"]
  },
  {
    number: "04",
    title: "AI-Assisted Engineering & Agentic Workflows",
    category: "Saama Technologies · Recent engineering initiatives",
    summary: "AI-assisted engineering workflows and proof-of-concept agent patterns supporting documentation, developer productivity and platform interaction.",
    role: "Technical contribution across workflow design and implementation",
    challenge: "Reduce repetitive engineering effort while retaining code quality, reviewability and predictable execution.",
    approach: [
      "Embedded AI agents in GitHub pull-request workflows to detect merges and generate module-level documentation.",
      "Used AI-assisted development tools for refactoring and documentation workflows.",
      "Explored agent-based interaction with clinical data platforms and controlled workflow execution.",
      "Developed a GenAI-based logging and diagnostics proof of concept integrated with cloud and container tooling."
    ],
    impact: ["The agent-based interaction and intelligent diagnostics work is presented as proof-of-concept / evaluation work, not as a generally deployed production product."],
    technologies: ["Python", "Agentic AI", "OpenAI", "Claude", "GitHub Copilot", "AWS CloudWatch", "Kubernetes"]
  },
  {
    number: "05",
    title: "Distributed Media Reporting Platform",
    category: "DXC Technology · Media & Broadcasting · 2019–2020",
    summary: "Backend and data-processing platform automating report generation and analytics across broadcast markets.",
    role: "Consultant Python Developer · Backend / Data Engineer",
    challenge: "Automate report workflows and process broadcast datasets with time-zone-aware aggregation and scalable service integration.",
    approach: [
      "Developed Python backend services using Flask and Starlette.",
      "Built data-processing pipelines with Pandas and NumPy.",
      "Implemented gRPC and Protobuf communication with PostgreSQL.",
      "Containerised services with Docker and deployed on Kubernetes.",
      "Exposed REST APIs and authored unit and integration tests."
    ],
    impact: ["Reported 60% reduction in manual reporting effort."],
    technologies: ["Python", "Flask", "Starlette", "Pandas", "NumPy", "gRPC", "Protobuf", "PostgreSQL", "Docker", "Kubernetes"]
  },
  {
    number: "06",
    title: "Real-Time Financial Data Processing",
    category: "Redions Technologies · Financial Services · 2019",
    summary: "Real-time market-position processing and P&L analytics for financial-services workflows.",
    role: "Software Engineer · Data Engineer / Backend Engineer",
    challenge: "Process live market feeds and provide current position and profitability information with reliable data validation.",
    approach: [
      "Built Kafka and Python processing for live market-data feeds.",
      "Implemented P&L calculations using Pandas DataFrames.",
      "Integrated Redis caching for frequently accessed market positions.",
      "Added validation controls to protect calculations from corrupted or delayed data."
    ],
    impact: ["Reported 20% reduction in storage costs through data-model and processing optimisation."],
    technologies: ["Python", "Apache Kafka", "Pandas", "Redis", "SQL"]
  },
  {
    number: "07",
    title: "Healthcare & Financial Application Engineering",
    category: "Dreamcare Developers · 2016–2019",
    summary: "Backend application development for hospital management and banking automation workflows.",
    role: "Software Developer · Backend Engineer",
    challenge: "Build secure backend services and APIs for operational workflows involving patient records, appointments, billing and banking automation.",
    approach: [
      "Developed Python and Django backend services and REST APIs.",
      "Optimised MongoDB queries using PyMongo.",
      "Implemented authentication, authorisation and role-based access controls.",
      "Deployed applications using AWS Elastic Beanstalk."
    ],
    impact: ["The supplied project profile reports a 40% improvement in MongoDB data-retrieval performance."],
    technologies: ["Python", "Django", "REST APIs", "MongoDB", "PyMongo", "AWS Elastic Beanstalk"]
  }
] as const;

export const featuredProjects = projects.slice(0, 3);
