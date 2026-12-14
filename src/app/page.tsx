import type { Metadata } from "next";
import VisitorPathDemo from "@/components/landing/VisitorPathDemo";
import StaticImage from "@/components/ui/StaticImage";
import { EXPERIMENTS } from "@/lib/experiments";
import { ogImage } from "@/lib/og";

export const metadata: Metadata = {
  title: "Playground · Yamparala Rahul",
  description: "Explore Yamparala Rahul’s designs and interactive experiments.",
  alternates: { canonical: "/" },
  ...ogImage({ title: "Playground", subtitle: "Designs and interactive experiments", category: "Playground" }),
};

const card = "group block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

export default function ExperimentsPage() {
  return (
    <main aria-label="Playground" className="mx-auto max-w-7xl px-5 py-7 text-[var(--text-primary)] sm:p-10">
      <ul className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {EXPERIMENTS.map((project, index) => {
          const href = project.standalone?.src ?? project.href;
          const newTab = project.standalone || href?.startsWith("https://");
          const content = (
            <>
              <span className="block aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)]">
                <StaticImage
                  sources={[{ src: project.preview.src, width: 480 }]}
                  alt=""
                  width={480}
                  height={360}
                  priority={index < 3}
                  data-zoom="off"
                  className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
                />
              </span>
              <span className="mt-3 block text-base font-semibold tracking-tight">{project.title}</span>
            </>
          );
          return (
            <li key={project.slug} id={project.slug}>
              {project.demo === "visitor-path" ? (
                <VisitorPathDemo className={card}>{content}</VisitorPathDemo>
              ) : (
                <a href={href} className={card} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener noreferrer" : undefined}>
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
