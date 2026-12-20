import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const facts = [
    ["Role", project.role],
    ["Timeline", project.timeline],
    ["Team", project.team],
    ["Tools", project.tools],
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <Link href="/" className="text-sm text-gray-500 hover:underline">
        ← Back to work
      </Link>

      <h1 className="mt-6 text-4xl font-bold tracking-tight">{project.title}</h1>
      <p className="mt-3 text-lg text-gray-600">{project.tagline}</p>
      {project.note && (
        <p className="mt-3 text-sm text-gray-500 italic">{project.note}</p>
      )}

      <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-gray-200 py-6">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs uppercase tracking-widest text-gray-500">{label}</dt>
            <dd className="mt-1 text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      {project.stats && (
        <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4">
          {project.stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-gray-50 p-4">
              <p className="text-3xl font-bold">{s.value}</p>
              <p className="mt-1 text-xs text-gray-500">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {project.links && (
        <div className="mt-6 flex flex-wrap gap-3">
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-black text-white text-sm px-5 py-2 hover:opacity-80 transition"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}

      <div className="mt-12 space-y-14">
        {project.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-semibold">{s.heading}</h2>

            {s.body && (
              <p className="mt-3 text-gray-700 leading-relaxed">{s.body}</p>
            )}

            {s.bullets && (
              <ul className="mt-4 space-y-3 list-disc pl-5 text-gray-700 leading-relaxed">
                {s.bullets.map((b, i) => (
                  <li key={i}>
                    {typeof b === "string" ? (
                      b
                    ) : (
                      <>
                        <strong className="text-gray-900">{b.label}: </strong>
                        {b.text}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}

            {s.quotes && (
              <div className="mt-6 space-y-3">
                {s.quotes.map((q) => (
                  <blockquote
                    key={q}
                    className="border-l-4 border-gray-300 pl-4 text-lg italic text-gray-700"
                  >
                    “{q}”
                  </blockquote>
                ))}
              </div>
            )}

            {s.takeaway && (
              <p className="mt-6 rounded-lg bg-gray-50 p-4 text-gray-800">
                <strong>Takeaway: </strong>
                {s.takeaway}
              </p>
            )}

            {s.images &&
              s.images.map((img) => (
                <figure key={img.src} className="mt-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full rounded-lg border border-gray-200"
                  />
                  {img.caption && (
                    <figcaption className="mt-2 text-sm text-gray-500">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
          </section>
        ))}
      </div>
    </main>
  );
}