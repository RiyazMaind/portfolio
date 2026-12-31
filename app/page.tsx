import FluidField from "./components/FluidField";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";
import { ViewTransition } from "react";

export default function Home() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "mainEntity": {
      "@type": "Person",
      "name": "Riyaz Maind",
      "givenName": "Riyaz",
      "familyName": "Maind",
      "url": "https://riyazmaind-portfolio.vercel.app",
      "image": "https://riyazmaind-portfolio.vercel.app/avatar.jpg",
      "jobTitle": "Software Engineer",
      "email": "riyazmaind@gmail.com",
      "sameAs": [
        "https://www.linkedin.com/in/riyaz-maind-66a108250/",
        "https://github.com/riyazmaind",
        "https://x.com/riyazmaind"
      ],
      "knowsAbout": ["Computer Vision", "Machine Learning", "Deep Learning", "Data Science", "Backend Development", "Python", "SQL", "PyTorch", "TensorFlow", "OpenCV", "Node.js", "Flask"],
      "description": "Riyaz Maind is a software developer working in computer vision, backend engineering and data science."
    }
  };

  return (
    <ViewTransition default="none" enter="fade-in" exit="fade-out">
      <div id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
        <FluidField />
        <Navbar />
        <Hero />
        <main>
          <About />
          <Experience />
          <Projects />
          <Education />
          <Contacts />
        </main>
        <Footer />
      </div>
    </ViewTransition>
  );
}
