const drive = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;

const certificates = [
  {
    name: "Deep Learning",
    school: "NPTEL, IIT Ropar",
    covers: "Neural networks, CNNs, RNNs, optimisation, autoencoders, PCA and attention.",
    href: drive("1dih9ZhyWQpqj0DLpGaqYxph-ClxXqS_b"),
  },
  {
    name: "Data Analytics with Python",
    school: "NPTEL, IIT Roorkee",
    covers: "Probability, hypothesis testing, ANOVA, regression, clustering and classification.",
    href: drive("1IdgChMw3m7FUwuI-AqoAbZGJM7Vcbio8"),
  },
  {
    name: "Introduction to Machine Learning",
    school: "NPTEL, IIT Kharagpur",
    covers: "Regression, SVMs, neural nets, ensemble learning, clustering and PAC theory.",
    href: drive("1kidCYHwwx_Mv4NVm8bntI6cyv7D189W7"),
  },
];

export default function Education() {
  return (
    <section id="education" className="section grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
      <div>
        <h2 className="heading">Education</h2>
        <h3 className="mt-10 text-lead font-bold leading-tight">B.Tech, Computer Science Engineering</h3>
        <p className="mt-2">M.S. Bidve Engineering College, Latur</p>
        <p className="text-small text-muted">2022 to 2026</p>
        <h3 className="mt-8 text-lead font-bold leading-tight">12th HSC</h3>
        <p className="mt-2">Dayanand Jr. Science College, Latur</p>
        <p className="text-small text-muted">2020 to 2022</p>
      </div>

      <div className="glass panel">
        <h3 className="text-lead font-bold">Certificates</h3>
        <p className="text-small text-muted">All completed July to September 2024</p>
        <ul className="mt-7 space-y-7">
          {certificates.map((c) => (
            <li key={c.name}>
              <a href={c.href} target="_blank" rel="noreferrer noopener" className="text-[1.125em] font-semibold">
                {c.name}
              </a>
              <p className="mt-1">{c.school}</p>
              <p className="text-small text-muted">{c.covers}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
