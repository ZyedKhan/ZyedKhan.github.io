// Everything on the Experience page and the Home timeline comes from this file.

export const career = [
  {
    company: "JNJ",
    payroll: "Geninvo payroll",
    period: "May 2026 – Present",
    designation: "Technical Lead Data Engineer",
    role: "Solution Architect & Engineer",
    summary: "Building and deploying Databricks applications, with Unity Catalog controlling who can see what, and contributing to a clinical data management and review tool. I'm bringing agentic AI into that tool with Amazon Q, Kiro and Genie, and I set the technical direction on compute engines (Spark, Dask, Polars and DuckDB) for reporting and analytics performance."
  },
  {
    company: "Saama Technologies",
    payroll: "",
    period: "March 2020 – May 2026",
    designation: "Principal Software Engineer",
    role: "Data Platform Engineering & Technical Leadership",
    summary: "Six years on enterprise clinical and operational data platforms, growing from Software Engineer to Principal Software Engineer and Lead Big Data Engineer. I worked on ingestion from files, databases, APIs and Kafka; PySpark and Airflow pipelines; history, lineage and metadata; data quality and fine-grained access control; and performance tuning. I also owned key platform components, ran code reviews and design forums, and mentored engineers."
  },
  {
    company: "DXC Technology",
    payroll: "",
    period: "October 2019 – March 2020",
    designation: "Consultant Python Developer",
    role: "Backend / Data Engineer",
    summary: "Built the backend services and data processing for a report-generation platform for a US media and broadcasting client, using Python, Flask, Starlette, Pandas, NumPy, gRPC, Protobuf, PostgreSQL, Docker and Kubernetes. Automating the reports cut manual reporting effort by 60%."
  },
  {
    company: "Redions Technologies",
    payroll: "",
    period: "April 2019 – October 2019",
    designation: "Software Engineer",
    role: "Data Engineer / Backend Engineer",
    summary: "Worked on a real-time position blotter for a financial-services client: Kafka and Python processing, P&L calculations in Pandas, Redis caching and data validation. Reworking the data models cut storage costs by 20%."
  },
  {
    company: "Dreamcare Developers",
    payroll: "",
    period: "November 2016 – April 2019",
    designation: "Software Developer",
    role: "Backend Engineer",
    summary: "Built Python and Django backends for a hospital management system and a banking automation and chatbot platform: REST APIs, authentication and authorisation, MongoDB query tuning (data retrieval got 40% faster) and deployment on AWS Elastic Beanstalk."
  }
] as const;

// Role changes at Saama. The 18 Mar 2020 entry was the joining level, so it is not listed.
export const promotions = [
  { date: "11 Nov 2020", role: "L2 · Associate Software Engineer" },
  { date: "31 May 2023", role: "L3 · Software Engineer" },
  { date: "15 Apr 2025", role: "L4 · Principal Software Engineer" }
] as const;

export const education = [
  { year: "2008", qualification: "SSC · 10th Grade", institution: "Sungrace High School, Pune", score: "77.07 %" },
  { year: "2010", qualification: "HSC · 12th Grade", institution: "Poona College of Arts, Science & Commerce, Pune", score: "65 %" },
  { year: "2013", qualification: "Bachelor of Computer Science", institution: "Poona College of Arts, Science & Commerce, Pune", score: "64.33 %" },
  { year: "2015", qualification: "Master of Computer Applications", institution: "Allana Institute of Management Sciences, Pune", score: "69.65 %" }
] as const;

// One item per point on the Home timeline.
//   major: true  -> large point with a card (education and employers)
//   major: false -> small marker on the line (Saama role changes)
// The list is in date order, left to right.
export type TimelineItem = {
  id: string;
  kind: "education" | "career" | "promotion";
  major: boolean;
  date: string;      // label shown on the point
  title: string;
  subtitle: string;  // second line on the card
  body: string;      // text in the pop-up
  href: string;      // "View details" link in the pop-up
};

const educationPoints: TimelineItem[] = education.map((item) => ({
  id: `edu-${item.year}`,
  kind: "education",
  major: true,
  date: item.year,
  title: item.qualification,
  subtitle: item.institution,
  body: `${item.institution}. Final score: ${item.score}.`,
  href: "/about/#education"
}));

const employerPoint = (index: number, date: string, shortPeriod: string, id: string): TimelineItem => ({
  id,
  kind: "career",
  major: true,
  date,
  title: career[index].company,
  subtitle: `${career[index].designation}${career[index].payroll ? ` · ${career[index].payroll}` : ""} · ${shortPeriod}`,
  body: career[index].summary,
  href: "/career/"
});

const promotionPoints: TimelineItem[] = promotions.map((item, i) => ({
  id: `promo-${i}`,
  kind: "promotion",
  major: false,
  date: item.date.slice(3),               // "11 Nov 2020" -> "Nov 2020"
  title: item.role.split(" · ")[1],       // "L2 · Associate Software Engineer" -> "Associate Software Engineer"
  subtitle: `Saama Technologies · ${item.role.split(" · ")[0]}`,
  body: `Role change at Saama Technologies on ${item.date}: ${item.role}.`,
  href: "/career/"
}));

export const timeline: TimelineItem[] = [
  ...educationPoints,
  employerPoint(4, "Nov 2016", "Nov 2016–Apr 2019", "job-dreamcare"),
  employerPoint(3, "Apr 2019", "Apr–Oct 2019", "job-redions"),
  employerPoint(2, "Oct 2019", "Oct 2019–Mar 2020", "job-dxc"),
  employerPoint(1, "Mar 2020", "Mar 2020–May 2026", "job-saama"),
  ...promotionPoints,
  employerPoint(0, "May 2026", "May 2026–Present", "job-jnj")
];
