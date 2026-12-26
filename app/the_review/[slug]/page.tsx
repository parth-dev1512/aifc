import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { articles, issue, type Block } from "../articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  return { title: a ? `${a.title} | The Review` : "The Review" };
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return <p>{b.text}</p>;
    case "italic":
      return <p className="italic text-on-surface-variant">{b.text}</p>;
    case "note":
      return <p className="text-sm italic text-on-surface-variant">{b.text}</p>;
    case "h":
      return <h2 className="text-2xl font-bold text-forest-brand pt-4">{b.text}</h2>;
    case "quote":
      return (
        <figure className="my-4 border-y-2 border-forest-brand py-5">
          <blockquote className="text-2xl italic text-forest-brand leading-snug">
            “{b.text}”
          </blockquote>
          {b.cite && (
            <figcaption className="mt-2 text-xs uppercase tracking-widest text-on-surface-variant">
              {b.cite}
            </figcaption>
          )}
        </figure>
      );
    case "list":
      return (
        <div>
          {b.intro && <p className="mb-2">{b.intro}</p>}
          <ol className="list-decimal pl-6 space-y-2">
            {b.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ol>
          {b.outro && <p className="mt-2">{b.outro}</p>}
        </div>
      );
    case "panelists":
      return (
        <div className="bg-surface-container border-l-4 border-forest-brand p-5">
          <span className="block uppercase tracking-widest text-xs font-bold text-forest-brand mb-3">
            Panelists
          </span>
          <ul className="space-y-2 text-sm">
            {b.people.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      );
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const i = articles.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const a = articles[i];
  const prev = articles[i - 1];
  const next = articles[i + 1];

  return (
    <PageShell
      name="the_review"
      className="bg-surface text-on-surface selection:bg-primary selection:text-white font-body-md"
    >
      <main className="max-w-3xl mx-auto px-container-padding pt-32 pb-section-gap">
        <Link href="/the_review" className="text-sm text-forest-brand font-semibold">
          ← {issue.name}, {issue.number}
        </Link>
        <header className="mt-8 pb-6 mb-8 border-b border-outline-variant/60">
          <span className="uppercase tracking-widest text-xs font-bold text-forest-brand">
            {a.number === "Theme" ? "Theme / Chief Editor’s Note" : `Article ${a.number}`}
          </span>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold text-forest-brand leading-tight">
            {a.title}
          </h1>
          {a.subtitle && (
            <p className="mt-2 text-xl italic text-on-surface-variant">{a.subtitle}</p>
          )}
          {a.number !== "Theme" && (
            <div className="mt-4 space-y-1">
              {a.byline.map((l) => (
                <p key={l} className="text-xs uppercase tracking-wider italic text-on-surface-variant">
                  {l}
                </p>
              ))}
            </div>
          )}
        </header>
        <article className="space-y-5 text-lg leading-relaxed">
          {a.body.map((b, k) => (
            <BlockView key={k} b={b} />
          ))}
        </article>
        <nav className="mt-16 pt-6 border-t border-outline-variant/60 grid grid-cols-2 gap-6 text-sm">
          <div>
            {prev && (
              <Link href={`/the_review/${prev.slug}`} className="group block">
                <span className="text-on-surface-variant">← Previous</span>
                <span className="block font-semibold text-forest-brand group-hover:underline">
                  {prev.indexTitle}
                </span>
              </Link>
            )}
          </div>
          <div className="text-right">
            {next && (
              <Link href={`/the_review/${next.slug}`} className="group block">
                <span className="text-on-surface-variant">Next →</span>
                <span className="block font-semibold text-forest-brand group-hover:underline">
                  {next.indexTitle}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </main>
    </PageShell>
  );
}
