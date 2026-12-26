import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { articles, issue } from "./articles";

export const metadata: Metadata = { title: "The Review" };

export default function Page() {
  const [note, ...rest] = articles;
  return (
    <PageShell
      name="the_review"
      className="bg-surface text-on-surface selection:bg-primary selection:text-white font-body-md"
    >
      <main className="max-w-container-max mx-auto px-container-padding pt-32 pb-section-gap">
        {/* Masthead */}
        <section className="pb-10 fade-in">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-4 border-double border-forest-brand">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-10 bg-forest-brand"></div>
                <span className="font-label-lg text-forest-brand uppercase tracking-widest text-xs font-bold">
                  {issue.number} · {issue.date}
                </span>
              </div>
              <h1 className="font-display-lg text-forest-brand leading-tight text-4xl lg:text-6xl font-bold">
                {issue.name}
              </h1>
              <p className="mt-4 font-body-lg text-on-surface-variant max-w-2xl leading-relaxed italic">
                {issue.tagline}
              </p>
            </div>
          </div>
        </section>

        {/* Theme */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-outline-variant/60">
          <div className="lg:col-span-4">
            <span className="font-label-lg text-forest-brand uppercase tracking-widest text-xs font-bold">
              Theme / Chief Editor’s Note
            </span>
          </div>
          <Link href={`/the_review/${note.slug}`} className="lg:col-span-8 group block">
            <h2 className="text-3xl lg:text-4xl font-bold text-forest-brand leading-tight group-hover:underline decoration-2 underline-offset-4">
              {note.title}
            </h2>
            <p className="text-xl text-on-surface-variant italic mt-2">{note.subtitle}</p>
            <blockquote className="mt-6 border-l-4 border-forest-brand pl-5 text-lg italic text-on-surface">
              “An impact claim is only worth as much as the evidence behind it.”
            </blockquote>
            <p className="mt-6 text-sm text-on-surface-variant">
              From the Editors in Chief: Mrigank Mukherjee &amp; Manvi Agarwal
            </p>
            <span className="inline-block mt-4 text-sm font-semibold text-forest-brand">
              Read the note →
            </span>
          </Link>
        </section>

        {/* Index */}
        <section className="pt-12">
          <span className="font-label-lg text-forest-brand uppercase tracking-widest text-xs font-bold block mb-6">
            In this issue
          </span>
          <ol className="divide-y divide-outline-variant/60 border-y border-outline-variant/60">
            {rest.map((a) => (
              <li key={a.slug}>
                <Link
                  href={`/the_review/${a.slug}`}
                  className="group grid grid-cols-[3.5rem_1fr] md:grid-cols-[5rem_1fr_auto] gap-x-4 gap-y-1 py-6 items-baseline"
                >
                  <span className="text-3xl md:text-4xl font-bold text-forest-brand/40 group-hover:text-forest-brand transition-colors">
                    {a.number}
                  </span>
                  <span className="text-xl md:text-2xl font-bold text-on-surface group-hover:text-forest-brand transition-colors">
                    {a.indexTitle}
                  </span>
                  <span className="col-start-2 md:col-start-3 text-sm text-on-surface-variant">
                    {a.author}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* Connect */}
        <section className="mt-20 bg-forest-brand text-white p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <h2 className="text-3xl font-bold mb-2">Connect With Us</h2>
            <p className="text-white/80 italic">
              Interested in impact finance? Want to contribute or suggest articles?
            </p>
          </div>
          <dl className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <dt className="uppercase tracking-widest text-xs font-bold text-white/60 mb-1">Email</dt>
              <dd>
                <a href={`mailto:${issue.email}`} className="underline underline-offset-4 break-all">
                  {issue.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-widest text-xs font-bold text-white/60 mb-1">Instagram</dt>
              <dd>
                <a href={issue.instagram.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                  {issue.instagram.handle}
                </a>
              </dd>
            </div>
          </dl>
        </section>
      </main>
    </PageShell>
  );
}
