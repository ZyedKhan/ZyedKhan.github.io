export const career = [
  {
    company: "Geninvo",
    period: "May 2026 – Present",
    designation: "Technical Lead Data Engineer",
    role: "Solution Architect & Engineer",
    summary: "Working on Databricks application development and deployment, Unity Catalog-governed data access, and reporting and data-processing solutions using Python, Spark, DuckDB, Polars and Dask. Contributing to clinical data management and review tooling, and integrating agentic AI capabilities using Amazon Q, Kiro and Genie. Current responsibilities include technical direction, compute-engine evaluation and performance optimisation."
  },
  {
    company: "Saama Technologies",
    period: "March 2020 – May 2026",
    designation: "Principal Software Engineer",
    role: "Data Platform Engineering & Technical Leadership",
    summary: "Worked on enterprise clinical and operational data platforms. Responsibilities included multi-source ingestion, PySpark and Airflow pipelines, Kafka streaming, historisation, metadata and lineage capture, data quality, fine-grained access controls, performance optimisation and technical leadership."
  },
  {
    company: "DXC Technology",
    period: "October 2019 – March 2020",
    designation: "Consultant Python Developer",
    role: "Backend / Data Engineer",
    summary: "Developed backend services and data-processing workflows for a report-generation platform in the media and broadcasting domain. Worked with Python, Flask, Starlette, Pandas, NumPy, gRPC, Protobuf, PostgreSQL, Docker and Kubernetes. Automated reporting workflows and reduced manual reporting effort by 60%, as reported in the project resume."
  },
  {
    company: "Redions Technologies",
    period: "April 2019 – October 2019",
    designation: "Software Engineer",
    role: "Data Engineer / Backend Engineer",
    summary: "Worked on a real-time position blotter for financial services, implementing Kafka and Python processing, P&L calculations using Pandas, Redis caching, data validation and processing improvements. The project resume reports a 20% reduction in storage costs."
  },
  {
    company: "Dreamcare Developers",
    period: "November 2016 – April 2019",
    designation: "Software Developer",
    role: "Backend Engineer",
    summary: "Developed Python and Django backend services for a Hospital Management System and a banking automation and chatbot platform. Work included REST APIs, MongoDB query optimisation, authentication and authorisation, and AWS Elastic Beanstalk deployment."
  }
] as const;

export const promotions = [
  { date: "18 Mar 2020", role: "L2 · Associate Consultant" },
  { date: "11 Nov 2020", role: "L2 · Associate Software Engineer" },
  { date: "31 May 2023", role: "L3 · Software Engineer" },
  { date: "15 Apr 2025", role: "L4 · Principal Software Engineer" }
] as const;


export const education = [
  { year: "2008", qualification: "SSC · 10th Grade", institution: "Sungrace High School, Pune", score: "77.07%" },
  { year: "2010", qualification: "HSC · 12th Grade", institution: "Poona College of Arts, Science & Commerce, Pune", score: "65%" },
  { year: "2013", qualification: "Bachelor of Computer Science", institution: "Poona College of Arts, Science & Commerce, Pune", score: "64.33" },
  { year: "2015", qualification: "Master of Computer Applications", institution: "Allana Institute of Management Sciences, Pune", score: "69.65" }
] as const;

export const careerTimeline = [
  ...education.map((item) => ({ year: item.year, date: item.year, title: item.qualification, detail: item.institution, kind: "education" })),
  { year: "2016", date: "Nov 2016", title: "Dreamcare Developers", detail: "Software Developer · Nov 2016–Apr 2019", kind: "career" },
  { year: "2019", date: "Apr 2019", title: "Redions Technologies", detail: "Software Engineer · Apr 2019–Oct 2019", kind: "career" },
  { year: "2019", date: "Oct 2019", title: "DXC Technology", detail: "Consultant Python Developer · Oct 2019–Mar 2020", kind: "career" },
  { year: "2020", date: "Mar 2020", title: "Saama Technologies", detail: "Principal Software Engineer · Mar 2020–May 2026", kind: "career" },
  ...promotions.map((item) => ({ year: item.date.slice(-4), date: item.date, title: item.role, detail: "Saama Technologies · Role progression", kind: "promotion" })),
  { year: "2026", date: "May 2026", title: "Geninvo", detail: "Technical Lead Data Engineer · May 2026–Present", kind: "career" },
  { year: "2026", date: "Present", title: "Current role", detail: "Technical Lead Data Engineer · Geninvo", kind: "promotion" }
] as const;
