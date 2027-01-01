const skills = [
  ["Languages", "Python, SQL"],
  ["Backend", "Node.js, Express.js, Flask, REST APIs, JWT authentication"],
  ["AI and machine learning", "Machine learning, deep learning, feature engineering, data preprocessing, model evaluation"],
  ["Libraries", "Scikit-learn, TensorFlow, PyTorch, Matplotlib"],
  ["Databases", "MongoDB, Mongoose, NoSQL databases"],
  ["Tools", "GitHub, Postman, Jupyter Notebook, Kaggle, Firebase, Docker"],
  ["Foundations", "Data structures and algorithms, object-oriented programming, DBMS, operating systems, computer networks"],
];

export default function About() {
  return (
    <section id="about" className="section">
      <p className="max-w-[30ch] font-display text-[clamp(1.75rem,1.1rem+2.6vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em]">
        I build computer vision applications and the backends that serve them,
        currently as a software engineer at Kodeshala.
      </p>
      <p className="mt-6 max-w-[58ch] text-muted">
        I graduated in computer science engineering in 2026 and live in Latur,
        Maharashtra. Before Kodeshala I led a team of data science interns,
        sped up ETL workflows and built sustainability dashboards.
      </p>

      <div className="glass panel mt-14">
        <h2 className="text-lead font-bold">Skills</h2>
        <dl className="mt-6 grid gap-x-14 gap-y-6 md:grid-cols-2">
          {skills.map(([group, items]) => (
            <div key={group}>
              <dt className="text-small text-muted">{group}</dt>
              <dd className="mt-1 font-medium">{items}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
