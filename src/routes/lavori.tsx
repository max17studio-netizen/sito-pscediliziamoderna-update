import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, SiteShell } from "@/components/site-shell";
import { PageHero } from "@/components/PageHero";
import { works } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/lavori")({
  component: Lavori,
  head: () => ({
    ...pageHead(
      "Lavori edili a Lissone e in Brianza",
      "Foto dei cantieri di P.S.C. Edilizia Moderna: ristrutturazioni, facciate, carpenteria metallica e isolamenti a Lissone, in Brianza e fuori provincia.",
      "/lavori",
    ),
  }),
});

function Lavori() {
  return (
    <SiteShell>
      <PageHero
        kicker="Lavori"
        title="Cantiere chiuso, casa abitata."
        lead="Foto dei cantieri: ristrutturazioni, facciate, carpenteria metallica e isolamenti."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="grid gap-x-8 gap-y-16">
          {works.map((work) => (
            <article key={work.slug}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-3xl font-medium">{work.title}</h2>
                {work.place ? (
                  <p className="text-xs tracking-[0.18em] uppercase text-muted">
                    {work.place}
                  </p>
                ) : null}
              </div>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted">{work.summary}</p>
              <div
                className={
                  work.images.length === 1
                    ? "mt-5"
                    : "mt-5 grid gap-4 sm:grid-cols-2"
                }
              >
                {work.images.map((src, index) => (
                  <img
                    key={src}
                    src={src}
                    alt={
                      work.images.length > 1
                        ? `${work.title}, foto ${index + 1}`
                        : work.place
                          ? `${work.title}, ${work.place}`
                          : work.title
                    }
                    className={
                      work.images.length === 1
                        ? "aspect-[16/9] w-full rounded-xl object-cover"
                        : "aspect-[4/3] w-full rounded-xl object-cover"
                    }
                  />
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
