import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/site/ProjectCard";
import { Reveal, Stagger, StaggerItem } from "@/components/site/Reveal";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { getHome, getProjects, mediaUrl } from "@/lib/data";

export default async function HomePage() {
  const [home, featured, heroProjects] = await Promise.all([
    getHome(),
    getProjects({ featured: true, limit: 6 }),
    getProjects({ limit: 15 }),
  ]);
  // Before anything is marked featured, show the first projects instead of an empty section.
  const projects = featured.length ? featured : await getProjects({ limit: 6 });

  const parallaxItems = heroProjects.flatMap((project) => {
    const thumbnail = mediaUrl(project.thumbnail, "card");
    if (!thumbnail) return [];

    return [
      {
        title: project.title,
        link: `/projects/${project.slug}`,
        thumbnail,
      },
    ];
  });

  const services = home.services ?? [];
  const skills = home.skills ?? [];
  const skillColumns = [
    { title: "Development", items: skills.filter((s) => s.category === "dev") },
    { title: "Design", items: skills.filter((s) => s.category === "design") },
  ].filter((column) => column.items.length);

  return (
    <>
      {/* Hero */}
      <HeroParallax products={parallaxItems} />

      {/* Selected work */}
      {projects.length > 0 && (
        <section className="container-site py-16">
          <Reveal className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                Recent projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="shrink-0 text-sm text-muted transition-colors hover:text-fg"
            >
              All projects →
            </Link>
          </Reveal>
          <Stagger className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <StaggerItem key={project.id}>
                <ProjectCard project={project} priority={index < 3} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* Services */}
      {services.length > 0 && (
        <section className="container-site py-16">
          <Reveal>
            <p className="eyebrow">What I Do</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              Services &amp; expertise
            </h2>
          </Reveal>
          <Stagger className="mt-10 border-t border-line">
            {services.map((service, index) => (
              <StaggerItem
                key={service.id ?? service.title}
                className="grid gap-4 border-b border-line py-8 md:grid-cols-[5rem_1fr_1fr] md:gap-8"
              >
                <span className="font-display text-3xl font-semibold text-muted/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
                <div>
                  {service.description && (
                    <p className="leading-relaxed text-muted">{service.description}</p>
                  )}
                  {service.skills?.length ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.skills.map((skill) => (
                        <li key={skill} className="chip">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      )}

      {/* Skills */}
      {skillColumns.length > 0 && (
        <section className="container-site py-16">
          <Reveal>
            <p className="eyebrow">Toolkit</p>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Skills</h2>
          </Reveal>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {skillColumns.map((column) => (
              <div key={column.title}>
                <Reveal as="div">
                  <h3 className="text-sm font-medium text-muted">{column.title}</h3>
                </Reveal>
                <Stagger as="ul" className="mt-4 space-y-4">
                  {column.items.map((skill) => (
                    <StaggerItem as="li" key={skill.id ?? skill.name}>
                      <div className="flex justify-between text-sm">
                        <span>{skill.name}</span>
                        <span className="text-muted">{skill.level}%</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
                        <div
                          className="h-full rounded-full bg-accent"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </StaggerItem>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="container-site py-20">
        <Reveal className="card px-6 py-16 text-center shadow-[0_8px_40px_-12px_rgb(15_23_42/0.12)] sm:px-12">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-semibold sm:text-5xl">
            {home.cta?.headline}
          </h2>
          {home.cta?.text && (
            <p className="mx-auto mt-5 max-w-xl text-muted">{home.cta.text}</p>
          )}
          <Link href="/contact" className="btn btn-primary mt-8">
            Start a Conversation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
