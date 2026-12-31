import experienceConfig from "../config/experience.json";
import projectsConfig from "../config/projects.json";
import { iconPaths, type IconName } from "./components/icons";

// Site text. Experience and Projects come from the JSON files in src/config/.

export type LinkItem = { label: string; href: string };

export const EMAIL = "ericcui@stanford.edu";

export const intro =
  "Stanford University computer science class of 2027. Currently a student interpretability researcher at SAIL.";

export const contacts: { label: string; href: string; icon: IconName }[] = [
  { label: "Email", href: `mailto:${EMAIL}`, icon: "mail" },
  { label: "GitHub", href: "https://github.com/EricCui2005", icon: "brand-github" },
  { label: "X", href: "https://x.com/EricCui29", icon: "brand-x" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eric-cui-003154233/",
    icon: "brand-linkedin",
  },
];

export type Role = {
  org: string;
  meta: string;
  body: string;
  // File name in public/logos/ (for example "aws.svg"). null shows the icon.
  logo: string | null;
  icon: IconName;
};

// The Experience text comes from src/config/experience.json. Edit that file.
type ExperienceEntry = {
  title: string;
  subtitle: string;
  description: string;
  logo: string | null;
  icon: string;
};

export const roles: Role[] = (
  experienceConfig.experience as ExperienceEntry[]
).map((entry) => {
  if (!(entry.icon in iconPaths)) {
    throw new Error(
      `src/config/experience.json: unknown icon "${entry.icon}" for "${entry.title}".`,
    );
  }
  return {
    org: entry.title,
    meta: entry.subtitle,
    body: entry.description,
    logo: entry.logo,
    icon: entry.icon as IconName,
  };
});

export type ProjectCategory = "research" | "software";

export type Project = {
  title: string;
  body: string;
  meta: string;
  category: ProjectCategory;
  // A Tabler icon, an image file in public/project-icons/, or no icon.
  icon: { kind: "tabler"; name: IconName } | { kind: "image"; file: string } | null;
  links: LinkItem[];
};

// The Projects text comes from src/config/projects.json. Edit that file.
// A name with a dot is an image file; any other name must be a Tabler icon in icons.tsx.
function projectIcon(entry: { title: string; icon?: string | null }): Project["icon"] {
  if (!entry.icon) return null;
  if (entry.icon.includes(".")) return { kind: "image", file: entry.icon };
  if (!(entry.icon in iconPaths)) {
    throw new Error(
      `src/config/projects.json: icon "${entry.icon}" for "${entry.title}" is not in src/app/components/icons.tsx.`,
    );
  }
  return { kind: "tabler", name: entry.icon as IconName };
}

type ProjectEntry = {
  title: string;
  subtitle: string;
  category: string;
  icon?: string | null;
  description: string;
  links: LinkItem[];
};

export const projects: Project[] = (
  projectsConfig.projects as ProjectEntry[]
).map((entry) => {
  if (entry.category !== "research" && entry.category !== "software") {
    throw new Error(
      `src/config/projects.json: category must be "research" or "software" for "${entry.title}".`,
    );
  }
  return {
    title: entry.title,
    body: entry.description,
    meta: entry.subtitle,
    category: entry.category,
    icon: projectIcon(entry),
    links: entry.links ?? [],
  };
});
