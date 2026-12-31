import type { Metadata } from "next";
import { Icon } from "../components/icons";
import { roles } from "../content";

const description =
  "Eric Cui’s experience in research and software engineering, from Stanford and Microsoft Research to Amazon Web Services.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  openGraph: { title: "Experience, Eric Cui", description, url: "/experience" },
};

export default function Experience() {
  return (
    <section className="column roles">
      <h1>
        Experience <Icon name="briefcase" size={32} />
      </h1>
      {roles.map((role) => (
        <article key={role.org} className="role">
          <div className="rail">
            <div className="logo-slot">
              {role.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/logos/${role.logo}`} alt="" />
              ) : (
                <Icon name={role.icon} size={22} />
              )}
            </div>
          </div>
          <div className="role-text">
            <h2>{role.org}</h2>
            <p className="meta">{role.meta}</p>
            <p className="body">{role.body}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
