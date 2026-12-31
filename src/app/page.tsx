import Image from "next/image";
import { Icon } from "./components/icons";
import { contacts, intro } from "./content";

export default function Home() {
  return (
    <section className="home">
      <div className="portrait">
        <Image
          src="/Eric.jpeg"
          alt="Portrait of Eric Cui"
          width={675}
          height={675}
          priority
          sizes="224px"
        />
      </div>
      <div className="home-text">
        <h1>Eric Cui</h1>
        <p className="intro">{intro}</p>
        <nav className="contact" aria-label="Contact">
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            aria-label={c.label}
            title={c.label}
            {...(c.href.startsWith("http") || c.href.endsWith(".pdf")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            <Icon name={c.icon} />
          </a>
        ))}
        </nav>
      </div>
    </section>
  );
}
