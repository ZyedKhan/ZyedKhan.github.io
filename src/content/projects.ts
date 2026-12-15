// Descriptions come from my November 2026 résumé and my detailed project document.
// Client names and internal product names are left out on purpose.
export const projects = [
  {
    number: "01",
    title: "Enterprise Data Platform Modernisation",
    category: "Saama Technologies · 2023 – May 2026",
    summary: "Enterprise platform work covering multi-source ingestion, clinical and operational data processing, metadata, history, governance and performance.",
    role: "Principal Software Engineer / Lead Big Data Engineer",
    challenge: "Bring ingestion and transformation for files, databases, APIs and Kafka into one consistent approach, while handling large, customer-segmented clinical and operational datasets.",
    approach: [
      "Built ingestion for S3 and SFTP files, Oracle, Redshift and PostgreSQL databases, APIs and Kafka-based streams.",
      "Developed RAW ingestion layers with history, lineage and metadata capture.",
      "Built transformation layers aligned with the SPDM, USDM and CDM standards.",
      "Re-engineered the data quality frameworks and fine-grained access controls for blinded and unblinded datasets.",
      "Worked on ML-assisted schema identification to cut down manual metadata mapping."
    ],
    impact: [
      "25% shorter runtimes for critical reporting workloads.",
      "15% faster queries after modernising legacy code.",
      "Owned critical platform components, ran code reviews and design forums, and mentored engineers."
    ],
    technologies: ["Python", "PySpark", "Apache Spark", "Airflow", "Kafka", "AWS", "Redshift", "Oracle", "PostgreSQL"]
  },
  {
    number: "02",
    title: "Enterprise Clinical Data Platform",
    category: "Saama Technologies · 2020–2023",
    summary: "A clinical and operational data integration platform handling multi-terabyte trial datasets for downstream analytics.",
    role: "Software Engineer",
    challenge: "Ingest and validate clinical and operational data from files and databases while keeping the data trustworthy and its history intact.",
    approach: [
      "Built Python, PySpark and Airflow ETL/ELT workflows for clinical and operational trial data.",
      "Built AWS S3 ingestion with integrity checks and bad-data quarantine.",
      "Set up data-lake processing for structured and unstructured datasets.",
      "Implemented SCD Type II history, with lineage and metadata capture.",
      "Secured ingestion and internal APIs with OAuth authentication and encryption."
    ],
    impact: [
      "30% less end-to-end ingestion time.",
      "40% less manual intervention, thanks to validation and bad-data handling."
    ],
    technologies: ["Python", "PySpark", "Apache Spark", "Airflow", "AWS S3", "OAuth", "SCD Type II"]
  },
  {
    number: "03",
    title: "Configurable API Ingestion Platform",
    category: "Saama Technologies · 2021–2023",
    summary: "An API ingestion platform for clinical and operational data, with dynamic orchestration and reusable ingestion logic.",
    role: "Software Engineer",
    challenge: "Make it quick and safe to onboard new API data sources through repeatable, secure and scalable ingestion workflows.",
    approach: [
      "Built API-driven ingestion pipelines.",
      "Generated Airflow DAGs dynamically from configuration.",
      "Ran distributed orchestration on Kubernetes-backed execution.",
      "Moved common ingestion logic into reusable utilities and added automated pipeline tests."
    ],
    impact: ["Onboarding a new API source became repeatable, and releases and pipeline tests became more reliable."],
    technologies: ["Python", "Apache Airflow", "Kubernetes"]
  },
  {
    number: "04",
    title: "AI-Assisted Engineering & Agentic Workflows",
    category: "Saama Technologies · Recent engineering initiatives",
    summary: "AI-assisted engineering workflows and proof-of-concept agents for documentation, developer productivity and platform interaction.",
    role: "Technical contribution across workflow design and implementation",
    challenge: "Cut repetitive engineering work without losing code quality, reviewability or predictable behaviour.",
    approach: [
      "Added AI agents to GitHub pull-request workflows to spot merges and write module-level documentation.",
      "Used AI-assisted development tools for refactoring and documentation.",
      "Explored agents that talk to clinical data platforms and run controlled workflows.",
      "Built a GenAI logging and diagnostics proof of concept connected to cloud and container tooling."
    ],
    impact: ["The agent-based interaction and the diagnostics work were proofs of concept and evaluation work, not generally deployed products."],
    technologies: ["Python", "Agentic AI", "OpenAI", "Claude", "GitHub Copilot", "AWS CloudWatch", "Kubernetes"]
  },
  {
    number: "05",
    title: "Distributed Media Reporting Platform",
    category: "DXC Technology · Media & Broadcasting · 2019–2020",
    summary: "A backend and data-processing platform that automated report generation and analytics across broadcast markets.",
    role: "Consultant Python Developer · Backend / Data Engineer",
    challenge: "Automate report workflows and process broadcast data with time-zone-aware aggregation and scalable service integration.",
    approach: [
      "Built Python backend services with Flask and Starlette.",
      "Built data-processing pipelines with Pandas and NumPy.",
      "Used gRPC and Protobuf to talk to PostgreSQL.",
      "Containerised the services with Docker and deployed them on Kubernetes.",
      "Exposed REST APIs and wrote unit and integration tests."
    ],
    impact: ["60% less manual reporting effort."],
    technologies: ["Python", "Flask", "Starlette", "Pandas", "NumPy", "gRPC", "Protobuf", "PostgreSQL", "Docker", "Kubernetes"]
  },
  {
    number: "06",
    title: "Real-Time Financial Data Processing",
    category: "Redions Technologies · Financial Services · 2019",
    summary: "Real-time market-position processing and P&L analytics for a financial-services client.",
    role: "Software Engineer · Data Engineer / Backend Engineer",
    challenge: "Process live market feeds and show current positions and profit and loss, with reliable data validation.",
    approach: [
      "Built Kafka and Python processing for live market-data feeds.",
      "Calculated P&L with Pandas DataFrames.",
      "Added Redis caching for frequently used market positions.",
      "Added validation to keep corrupted or delayed data out of the calculations."
    ],
    impact: ["20% lower storage costs from reworking the data models and processing."],
    technologies: ["Python", "Apache Kafka", "Pandas", "Redis"]
  },
  {
    number: "07",
    title: "Healthcare & Financial Application Engineering",
    category: "Dreamcare Developers · 2016–2019",
    summary: "Backend applications for hospital management and banking automation workflows.",
    role: "Software Developer · Backend Engineer",
    challenge: "Build secure backend services and APIs for workflows covering patient records, appointments, billing and banking automation.",
    approach: [
      "Built Python and Django backend services and REST APIs.",
      "Tuned MongoDB queries with PyMongo.",
      "Added authentication, authorisation and role-based access control.",
      "Deployed the applications on AWS Elastic Beanstalk."
    ],
    impact: ["MongoDB data retrieval became 40% faster."],
    technologies: ["Python", "Django", "REST APIs", "MongoDB", "PyMongo", "AWS Elastic Beanstalk"]
  }
] as const;

export const featuredProjects = projects.slice(0, 3);
