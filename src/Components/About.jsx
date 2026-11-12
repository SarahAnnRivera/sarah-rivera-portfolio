

import "./About.css";
import Reveal from "./Reveal";
import Compass from "./Compass";

const skillGroups = [
  {
    title: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5"],
  },
  {
    title: "Styling",
    skills: ["CSS3", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React", "Next.js", "Redux Toolkit", "Axios"],
  },
  {
    title: "Backend & Integrations",
    skills: [
      "REST APIs",
      "Firebase",
      "Firestore",
      "Supabase",
      "PostgreSQL",
      "Stripe Checkout",
      "Resend",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git & GitHub", "Vite", "Vercel", "Jira"],
  },
  {
    title: "Business & Delivery",
    skills: [
      "Technical Discovery",
      "Stakeholder Management",
      "Consultative Negotiation",
      "Project Coordination",
      "Budget Management",
    ],
  },
];

function About() {
  return (
    <section className="about" id="about">
      <div className="section__divider">
        <span></span>
        <span className="section__divider-mark">
          <Compass />
        </span>
        <span></span>
      </div>

      <div className="about__content">
        <Reveal>
          <div className="about__intro">
            <p className="section__eyebrow">ABOUT</p>

            <h2>Thoughtful solutions, built around real needs.</h2>

            <p>
              I approach every project by understanding the people,
              priorities, and challenges behind it. Whether
              coordinating stakeholders, navigating complex
              requirements, or building an application, I value
              clear communication, thoughtful design, and
              practical execution.
            </p>
          </div>
        </Reveal>
            </div>

      <div className="section__divider about__inner-divider">
        <span></span>
        <span className="section__divider-mark">
          <Compass />
        </span>
        <span></span>
      </div>

      <Reveal delay={250}>
        <div className="about__skills">
          <p className="section__eyebrow">SKILLS</p>

          <div className="skills__categories">
            {skillGroups.map((group) => (
              <div className="skills__category" key={group.title}>
                <h3 className="skills__category-title">
                  {group.title}
                </h3>

                <div className="skills__grid">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default About;
