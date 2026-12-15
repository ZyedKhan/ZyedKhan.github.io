export const site = {
  brand: "ZK",
  title: "Mohammed Zaid Khan | Tech Lead Data Engineer & Data & AI Solution Architect",
  url: "https://zyedkhan.github.io",
  description: "Mohammed Zaid Khan — Tech Lead Data Engineer & Data & AI Solution Architect with 10 years of experience across data platforms, Python engineering and distributed systems.",
  positioning: "Mohammed Zaid Khan",
  intro: "Technical Lead Data Engineer and Data & AI Solution Architect with 10 years of experience building enterprise data platforms, distributed systems and cloud solutions."
} as const;

// Contact links used on the Contact page. The email address is deliberately not stored here:
// it is put together in the browser when someone clicks Copy or Send (see contact/index.astro).
export const contact = {
  linkedin: "https://www.linkedin.com/in/mohammed-zaid-khan-104aa0178/",
  github: "https://github.com/ZyedKhan"
} as const;

// What I'm looking for. Shown on About and Contact.
export const openTo = {
  roles: ["Technical Lead / Principal Data Engineer", "Lead Python Engineer"],
  arrangements: "Remote roles, freelance work and opportunities abroad"
} as const;

export const personal = {
  location: "Pune, India",
  languages: "Urdu and Hindi (mother tongues), English (fluent), Marathi",
  outsideWork: "Cricket, badminton, snooker, reading and games"
} as const;
