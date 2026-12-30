import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { WorkIndex } from "@/components/WorkIndex";
import { allProjects } from "@/data/projects";

export default function Projects() {
  const featured = allProjects.filter((p) => p.featured);
  const other = allProjects.filter((p) => !p.featured);

  return (
    <>
      <Seo
        title="Work"
        description="Selected work — case studies across web, mobile, data and machine learning, from a Khmer news search engine to a live system for a Japanese company."
        path="/projects"
      />
      <PageHeader
        index="Work"
        eyebrow="Selected case studies"
        title="Every project I have worked on."
        description="Not a wall of cards. Each of these is a case study — the problem, the thinking, the build and what I learned."
      />

      <section className="measure">
        <WorkIndex projects={featured} showImages />
      </section>

      {other.length > 0 && (
        <section className="measure mt-24">
          <span className="label">Also in the archive</span>
          <div className="mt-8">
            <WorkIndex projects={other} startIndex={featured.length + 1} />
          </div>
        </section>
      )}
    </>
  );
}
