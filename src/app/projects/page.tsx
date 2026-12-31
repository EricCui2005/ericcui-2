import type { Metadata } from "next";
import { Icon } from "../components/icons";
import { projects } from "../content";

const description =
  "Projects by Eric Cui in interpretability, machine learning, and applied math.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  openGraph: { title: "Projects, Eric Cui", description, url: "/projects" },
};

export default function Projects() {
  return (
    <section className="wide">
      <h1>
        Projects <Icon name="flask" size={32} />
      </h1>
      <div className="grid">
        {projects.map((project) => (
          <article key={project.title} className="card project">
            <div className="card-top">
              <h2>{project.title}</h2>
              {project.icon && (
                <div className="project-icon">
                  {project.icon.kind === "tabler" ? (
                    <Icon name={project.icon.name} size={24} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/project-icons/${project.icon.file}`} alt="" />
                  )}
                </div>
              )}
            </div>
            <p className="meta project-subtitle">{project.meta}</p>
            <p className="body">{project.body}</p>
            <div className="card-bottom">
              <p className="meta card-links">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                ))}
              </p>
              <p className={`meta category category-${project.category}`}>
                {project.category === "research" ? "Research" : "Software"}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
