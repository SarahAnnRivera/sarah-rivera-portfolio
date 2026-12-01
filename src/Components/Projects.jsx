import "./Projects.css";
import Reveal from "./Reveal";
import Compass from "./Compass";
import formaImage from "../assets/forma.png";
import vidaraImage from "../assets/vidarai.png";
import unsealedImage from "../assets/unsealed.png";

function Projects() {
  const projects = [
     {
      title: "Vidara",
      stack: "React • TypeScript • Vite • React Router",
      description:
        "A curated luxury home furnishings platform built with scalable product architecture, dynamic collections, editorial product displays, and affiliate commerce integration.",
      image: vidaraImage,
      live: "https://vidarahome.com/",
      github: "https://github.com/SarahAnnRivera/vidara.git",
    },
    {
      title: "Forma",
      stack: "React • TypeScript • Vite • React Router",
      description:
        "A luxury wellness storefront featuring dynamic product routing, curated collections, reusable product components, and direct-to-manufacturer affiliate purchasing.",
      image: formaImage,
      live: "https://www.formaprivatewellness.com/",
      github: "https://github.com/SarahAnnRivera/forma-wellness.git",
    },
    {
      title: "Unsealed",
      stack: "React • JavaScript • Node.js • Supabase • Stripe • Resend",
      description:
        "An original digital storytelling platform featuring interactive story selection, Stripe-powered checkout, Supabase enrollment management, and automated email delivery with scheduled and binge-reading options.",
      image: unsealedImage,
      live: "https://un-sealed.vercel.app/",
      github: "https://github.com/SarahAnnRivera/unsealed.git",
    },
   
  ];

  return (
    <section className="projects" id="projects">
      <div className="section__divider">
        <span></span>
        <span className="section__divider-mark"><Compass /></span>
        <span></span>
      </div>

      <div className="projects__header">
        <p className="section__eyebrow">SELECTED WORK</p>
        <h2>Projects built with purpose.</h2>
      </div>

      <div className="projects__grid">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 180}>
            <article className="project__card">
              <div className="project__image">
                <img src={project.image} alt={project.title} />

              <div className="project__overlay">
                <div className="project__overlay-content">
                  <p>{project.stack}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project__links">
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      Live Site
                    </a>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
            </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;