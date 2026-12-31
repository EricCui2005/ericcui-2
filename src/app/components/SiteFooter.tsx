import { contacts } from "../content";

// Site footer (on request): the name and the contact links as text, on every page.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="meta">Eric Cui</p>
        <nav aria-label="Contact" className="footer-links meta">
          {contacts.map((contact) => {
            const external = contact.href.startsWith("http");
            return (
              <a
                key={contact.label}
                href={contact.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {contact.label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
