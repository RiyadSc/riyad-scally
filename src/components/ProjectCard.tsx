import Link from "next/link";
import type { Project } from "@/lib/content";
import { isScreenshotVisual, ProjectVisual } from "@/components/ProjectVisual";
import { Tag } from "@/components/ui";

export function ProjectCard({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  const href = project.caseStudy
    ? `/case-studies/${project.caseStudy}`
    : project.href ?? `/work#${project.slug}`;
  const external = !project.caseStudy && !!project.href;
  const cta = project.caseStudy ? "View Case Study" : "View Project";
  const screenshot = isScreenshotVisual(project.visual);

  const cardClass =
    "group block scroll-mt-28 rounded-[4px] border border-hairline bg-paper p-7 transition-[transform,border-color] duration-300 ease-luxe hover:-translate-y-1 hover:border-bronze md:p-10 lg:p-12";

  const cardContent = (
      <div
        className={`grid items-center gap-9 md:gap-12 ${
          large ? "md:grid-cols-[0.85fr_1.15fr]" : "md:grid-cols-2"
        }`}
      >
        <div className="order-2 md:order-1">
          <div className="flex items-center gap-3">
            <span className="label-mono text-charcoal/60">{project.index}</span>
            <span className="h-px w-6 bg-hairline" />
            <span className="label-mono text-bronze">{project.status}</span>
          </div>

          <h3
            className={`mt-5 font-serif tracking-[-0.02em] text-obsidian ${
              large
                ? "text-[clamp(2.25rem,4vw,3.25rem)]"
                : "text-[clamp(1.9rem,3vw,2.6rem)]"
            } leading-[1.02]`}
          >
            {project.title}
          </h3>

          <p className="mt-3 font-serif text-[18px] italic leading-snug text-charcoal md:text-[20px]">
            {project.oneLiner}
          </p>

          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.65] text-charcoal">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>

          <span className="mt-8 inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-obsidian">
            {cta}
            <span className="text-bronze transition-transform duration-300 ease-luxe group-hover:translate-x-1">
              →
            </span>
          </span>
        </div>

        <div className="order-1 md:order-2">
          {screenshot ? (
            <ProjectVisual
              visual={project.visual}
              className="block w-full"
              priority={large}
            />
          ) : (
            <div className="relative aspect-4/3 overflow-hidden rounded-[4px] md:aspect-16/11">
              <ProjectVisual
                visual={project.visual}
                className="absolute inset-0 h-full w-full transition-transform duration-500 ease-luxe group-hover:scale-[1.025]"
              />
            </div>
          )}
        </div>
      </div>
  );

  if (external) {
    return (
      <a
        id={project.slug}
        href={href}
        target="_blank"
        rel="noreferrer"
        className={cardClass}
      >
        {cardContent}
      </a>
    );
  }

  return (
    <Link id={project.slug} href={href} className={cardClass}>
      {cardContent}
    </Link>
  );
}
