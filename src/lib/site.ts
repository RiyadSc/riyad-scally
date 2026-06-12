export const site = {
  name: "Riyad Scally",
  role: "Founder / Builder / Babson College",
  title: "Riyad Scally — Founder, Builder, Babson College",
  description:
    "Riyad Scally is a founder and AI-assisted builder focused on practical SaaS products, startup validation, product strategy, and execution.",
  url: "https://riyadscally.com",
};

export const contact = {
  email: "flrsh.store1@gmail.com",
  linkedin: "https://www.linkedin.com/in/riyad-scally/",
  github: "https://github.com/RiyadSc",
};

export const nav = [
  { label: "Work", href: "/work", index: "01" },
  { label: "Memos", href: "/case-studies", index: "02" },
  { label: "Notes", href: "/notes", index: "03" },
  { label: "Profile", href: "/about", index: "04" },
  { label: "Contact", href: "/contact", index: "05" },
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
