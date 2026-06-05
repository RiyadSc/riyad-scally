export const site = {
  name: "Riyad Scally",
  role: "Founder & AI-assisted full-stack builder",
  title: "Riyad Scally | Founder, Builder, Babson Student",
  description:
    "Riyad Scally is a Babson College student, founder of IronStamp, and AI-assisted full-stack builder focused on SaaS, business strategy, startup execution, and practical software products.",
  url: "https://riyadscally.com",
};

export const contact = {
  email: "flrsh.store1@gmail.com",
  linkedin: "https://www.linkedin.com/in/riyad-scally/",
  github: "https://github.com/RiyadSc",
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Notes", href: "/notes" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type SocialId = "linkedin" | "github" | "email";

export const socials: {
  id: SocialId;
  label: string;
  href: string;
}[] = [
  { id: "linkedin", label: "LinkedIn", href: contact.linkedin },
  { id: "github", label: "GitHub", href: contact.github },
  { id: "email", label: "Email", href: `mailto:${contact.email}` },
];
