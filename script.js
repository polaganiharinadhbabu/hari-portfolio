const skills = {
  Languages: ["Python", "JavaScript"],
  Frontend: ["React.js", "HTML5", "CSS3", "Vite"],
  Backend: ["Django", "FastAPI", "REST APIs", "JWT"],
  Databases: ["PostgreSQL", "MySQL", "SQLAlchemy", "Alembic", "Supabase"],
  AI: ["Gemini API"],
  Tools: ["Git", "GitHub", "Vercel", "Render", "VS Code"],
};

const projects = [
  {
    name: "RentProof",
    desc: "AI-Assisted Rental Management & Property Inspection · 2026",
    features: [
      "Property listings, rental applications, tenancy tracking, maintenance and home service bookings.",
      "Gemini Vision-assisted move-in and move-out inspections with photo evidence and Supabase Storage.",
      "Role-based access, JWT, provider profiles, reviews and status notifications.",
    ],
    tech: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "SQLAlchemy",
      "Supabase",
      "Gemini Vision",
      "JWT",
      "Docker",
    ],
    live: "https://rentproof-weld.vercel.app",
    repo: "https://github.com/polaganiharinadhbabu/RentProof",
  },
  {
    name: "CareerPilot AI",
    desc: "AI Resume Analyzer & Chatbot · 2026",
    features: [
      "Django authentication and contextual chatbot, plus FastAPI PDF/DOCX resume analysis.",
      "Gemini-powered scoring, skill-gap analysis, suggestions and interview questions; PostgreSQL history.",
      "Shared JWT and protected REST APIs; React on Vercel, Django and FastAPI on Render.",
    ],
    tech: [
      "Python",
      "Django",
      "FastAPI",
      "React",
      "PostgreSQL",
      "Supabase",
      "Gemini API",
      "JWT",
    ],
    live: "https://careerpilot-ai-pied-delta.vercel.app",
    repo: "https://github.com/polaganiharinadhbabu/CareerPilot-AI",
  },
];

const tags = (items) =>
  `<div class="tags">${items.map((item) => `<span class="tag">${item}</span>`).join("")}</div>`;

document.querySelector("#skills-grid").innerHTML = Object.entries(skills)
  .map(
    ([name, items]) =>
      `<article class="card"><h3>${name}</h3>${tags(items)}</article>`,
  )
  .join("");

document.querySelector("#project-grid").innerHTML = projects
  .map(
    (project) => `
      <article class="card">
        <div class="project-top">${project.name}</div>
        <h3>${project.name}</h3>
        <p>${project.desc}</p>
        <ul>${project.features.map((feature) => `<li>${feature}</li>`).join("")}</ul>
        ${tags(project.tech)}
        <div class="buttons">
          ${project.live ? `<a class="btn" href="${project.live}">Live demo ↗</a>` : ""}
          ${project.repo ? `<a class="btn secondary" href="${project.repo}">Repository ↗</a>` : ""}
          ${project.api ? `<a class="btn secondary" href="${project.api}">Backend ↗</a>` : ""}
          ${project.status ? `<span class="eyebrow">${project.status}</span>` : ""}
        </div>
      </article>
    `,
  )
  .join("");
