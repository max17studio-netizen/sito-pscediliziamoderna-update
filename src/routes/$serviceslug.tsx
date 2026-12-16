import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteShell } from "@/components/site-shell";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { services, worksFor } from "@/lib/site";
import { pageHead, serviceJsonLd } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/$serviceslug")({
  component: ServiceDetailComponent,
  head: ({ params }) => {
    const service = services.find((item) => item.slug === params.serviceslug);
    if (!service) {
      return {
        meta: [
          { title: "Servizio non trovato — P.S.C. Edilizia Moderna" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    return {
      ...pageHead(
        `${service.title} a Lissone`,
        `${service.lead} Impresa edile a Lissone e in Monza e Brianza.`,
        `/${service.slug}`,
      ),
    };
  },
});

function ServiceDetailComponent() {
  const { serviceslug } = Route.useParams();

  // Trova il servizio specifico basandosi sullo slug nell'indirizzo web
  const service = services.find((s) => s.slug === serviceslug);

  if (!service) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-xl py-40 text-center">
          <h1 className="text-2xl font-bold">Servizio non trovato</h1>
          <Link to="/servizi" className="mt-4 inline-block text-primary">Torna ai servizi</Link>
        </div>
      </SiteShell>
    );
  }

  const related = worksFor(service.slug);

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }}
      />
      <div className="mx-auto max-w-6xl px-5 py-32 md:py-40">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Servizi", href: "/servizi" },
            { label: service.title, href: `/${service.slug}` },
          ]}
        />

        <div className="grid gap-12 md:grid-cols-12 items-start">
          <div className="md:col-span-7">
            <h1 className="font-display text-4xl font-bold tracking-tight text-fg md:text-5xl">
              {service.title}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-muted whitespace-pre-line">
              {service.lead}
            </p>

            {/* Punti di forza / Caratteristiche del servizio */}
            <div className="mt-8">
              <h2 className="text-sm font-semibold tracking-wider uppercase text-fg/50">Cosa include l'intervento:</h2>
              <ul className="mt-4 space-y-2.5">
                {service.points?.map((point, index) => (
                  <li key={index} className="flex items-center gap-3 text-sm text-fg/80">
                    <span className="size-1.5 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-10 bg-surface rounded-xl p-6 border border-border">
              <h2 className="text-lg font-semibold">Richiedi un preventivo per questo servizio</h2>
              <p className="mt-2 text-sm text-muted">Effettuiamo sopralluoghi gratuiti a Lissone, in tutta la provincia di Monza e Brianza e nell'area della Lombardia.</p>
              <Link to="/contatti" hash="richiedi-preventivo" className="mt-4 inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-fg hover:opacity-90 transition-opacity">
                Richiedi sopralluogo gratuito
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl border border-border bg-surface aspect-[4/3] md:aspect-square">
              <img 
                src={service.image} 
                alt={service.title} 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* SEZIONE FILTRATA DEI PROGETTI RECENTI */}
        <section className="mt-24 border-t border-border pt-16">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-medium">Interventi recenti di {service.title.toLowerCase()}</h2>
              <p className="text-sm text-muted">I nostri cantieri completati con successo sul territorio.</p>
            </div>
            <Link to="/lavori" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:opacity-80 transition-opacity">
              Vedi tutte le realizzazioni <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {related.length > 0 ? (
            <div className="mt-10 space-y-12">
              {related.map((work) => (
                <article key={work.slug}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-medium">{work.title}</h3>
                    {work.place ? (
                      <p className="text-xs tracking-[0.18em] uppercase text-muted">
                        {work.place}
                      </p>
                    ) : null}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                    {work.summary}
                  </p>
                  <div
                    className={
                      work.images.length === 1
                        ? "mt-4"
                        : "mt-4 grid gap-4 sm:grid-cols-2"
                    }
                  >
                    {work.images.map((src, index) => (
                      <img
                        key={src}
                        src={src}
                        alt={
                          work.images.length > 1
                            ? `${work.title}, foto ${index + 1}`
                            : work.title
                        }
                        className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
                      />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-xl bg-surface border border-border p-8 text-center text-sm text-muted">
              Le foto dei nuovi cantieri per questa specifica categoria sono in fase di caricamento ed elaborazione tecnica.
            </div>
          )}
        </section>

        <section className="mt-16 border-t border-border pt-12">
          <h2 className="font-display text-3xl font-medium">Altri servizi</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {services
              .filter((item) => item.slug !== service.slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link
                    to="/$serviceslug"
                    params={{ serviceslug: item.slug }}
                    className="text-sm font-medium hover:text-primary"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}