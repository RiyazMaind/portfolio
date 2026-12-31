import EtlDemo from "./EtlDemo";

const roles = [
  {
    title: "Team lead, data science",
    company: "Honeybee Digital",
    place: "Ahmedabad, remote",
    period: "Dec 2025 to Jan 2026",
    points: ["Led a team of data science interns on end-to-end AI projects."],
  },
  {
    title: "Data science intern",
    company: "Honeybee Digital",
    place: "Ahmedabad, remote",
    period: "Nov 2025 to Jan 2026",
    points: [
      "Improved ETL workflows, achieving a 500%+ performance boost.",
      "Built chatbot workflows and backend services using Flask.",
    ],
    demo: true,
  },
  {
    title: "Data analyst intern",
    company: "Carbon Crunch",
    place: "Noida, remote",
    period: "Mar to May 2025",
    points: [
      "Built ESG, BRSR and GHG dashboards using Power BI and Tableau.",
      "Assisted with sustainability data collection, validation and reporting.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="heading">Experience</h2>

      <article className="glass panel mt-10 grid gap-6 md:grid-cols-[1fr_1.2fr] md:gap-12">
        <div>
          <h3 className="text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-bold leading-tight tracking-[-0.02em]">
            Software engineer
          </h3>
          <p className="mt-2 text-lead">Kodeshala</p>
          <p className="mt-2 text-muted">Latur, remote. April 2026 to now.</p>
        </div>
        <ul className="space-y-4 text-[1.125em] md:pt-2">
          <li>Developing computer vision applications using Python, OpenCV and deep learning.</li>
          <li>Building full-stack applications and backend APIs with scalable deployment.</li>
        </ul>
      </article>

      <ol className="mt-16 space-y-14">
        {roles.map((role) => (
          <li key={role.title} className="grid gap-4 md:grid-cols-[1fr_1.2fr] md:gap-12 md:px-[clamp(1.5rem,4vw,3rem)]">
            <div>
              <h3 className="text-lead font-bold leading-tight">{role.title}</h3>
              <p className="mt-1 font-medium">{role.company}</p>
              <p className="text-small text-muted">
                {role.place}. {role.period}.
              </p>
            </div>
            <div>
              <ul className="space-y-2">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {role.demo ? <EtlDemo /> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
