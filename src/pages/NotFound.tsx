import { Seo } from "@/components/Seo";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" />
      <section className="measure flex min-h-[60vh] flex-col justify-center py-24">
        <span className="label">Error 404</span>
        <h1 className="mt-6 max-w-2xl text-display font-semibold tracking-tight text-balance">
          This page took a detour.
        </h1>
        <p className="mt-5 max-w-md text-lg text-ink-2">
          The page you're looking for doesn't exist or has moved.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <LinkButton to="/" variant="solid" size="md">
            Back home
          </LinkButton>
          <LinkButton to="/projects" variant="text">
            Browse work →
          </LinkButton>
        </div>
      </section>
    </>
  );
}
