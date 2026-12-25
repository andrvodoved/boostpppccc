import type { PageData } from "@/content/types";
import { PageCard } from "./PageCard";

export function RelatedLinks({
  pages,
  title = "Читайте также",
}: {
  pages: PageData[];
  title?: string;
}) {
  if (!pages.length) return null;
  return (
    <section aria-labelledby="related-title" className="my-14">
      <h2 id="related-title" className="mb-6 text-2xl font-extrabold text-white sm:text-3xl">
        {title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pages.map((p) => (
          <PageCard key={p.slug} page={p} />
        ))}
      </div>
    </section>
  );
}
