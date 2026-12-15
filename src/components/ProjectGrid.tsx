import VisitorPathDemo from "@/components/landing/VisitorPathDemo";
import StaticImage from "@/components/ui/StaticImage";
import Link from "next/link";
import { EXPERIMENTS, DESIGN_STUDIES } from "@/lib/experiments";
import { MELLO_ORIGIN } from "@/lib/mello-assets";
const card =
  "group block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

// Display one frame of the original pixel art at the device's resolution.
function MelloCover() {
  return (
    <span className="relative block size-full bg-[#ebe7df] [image-rendering:pixelated]">
      <span className="absolute left-[19%] bottom-[17%] aspect-square w-[27%] overflow-hidden">
        <StaticImage
          sources={[{ src: MELLO_ORIGIN + "/sprites/mello.webp", width: 768 }]}
          alt=""
          width={768}
          height={384}
          data-zoom="off"
          className="w-[600%] max-w-none"
        />
      </span>
      <StaticImage
        sources={[
          { src: MELLO_ORIGIN + "/sprites/mello-doghouse.webp", width: 128 },
        ]}
        alt=""
        width={128}
        height={128}
        data-zoom="off"
        className="absolute bottom-[17%] left-[44%] w-[40%]"
      />
    </span>
  );
}

export default function ProjectGrid({
  studies = false,
}: {
  studies?: boolean;
}) {
  const projects = studies ? DESIGN_STUDIES : EXPERIMENTS;
  return (
    <main
      aria-label="Playground"
      className="mx-auto max-w-7xl px-5 py-7 text-[var(--text-primary)] sm:p-10"
    >
      <nav
        aria-label="Project collections"
        className="mb-7 flex gap-6 text-sm font-medium"
      >
        {[
          ["/", "Originals"],
          ["/design-studies", "Design Studies"],
        ].map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              studies === (href === "/design-studies") ? "page" : undefined
            }
            className="border-b-2 border-transparent pb-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] aria-[current=page]:border-current aria-[current=page]:text-[var(--text-primary)]"
          >
            {label}
          </Link>
        ))}
      </nav>
      <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => {
          const href = project.standalone?.src ?? project.href;
          const newTab = project.standalone || href?.startsWith("https://");
          const content = (
            <>
              <span className="block aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)]">
                {project.slug === "mello" ? (
                  <MelloCover />
                ) : (
                  <StaticImage
                    sources={
                      project.preview.sources ??
                      project.wide?.sources ?? [
                        { src: project.preview.src, width: 480 },
                      ]
                    }
                    sizes="(min-width: 1280px) 384px, (min-width: 1024px) calc((100vw - 128px) / 3), (min-width: 640px) calc((100vw - 104px) / 2), calc(100vw - 40px)"
                    alt=""
                    width={1440}
                    height={1080}
                    priority={index < 3}
                    data-zoom="off"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
                  />
                )}
              </span>
              <span className="mt-3 block text-base font-semibold tracking-tight">
                {project.title}
              </span>
            </>
          );
          return (
            <li key={project.slug} id={project.slug}>
              {project.demo === "visitor-path" ? (
                <VisitorPathDemo className={card}>{content}</VisitorPathDemo>
              ) : (
                <a
                  href={href}
                  className={card}
                  target={newTab ? "_blank" : undefined}
                  rel={newTab ? "noopener noreferrer" : undefined}
                >
                  {content}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
