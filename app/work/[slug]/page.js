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

      <dl className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4 border-y border-gray-200 py-6">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs uppercase tracking-widest text-gray-500">{label}</dt>
            <dd className="mt-1 text-sm font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 space-y-12">
        {project.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-2xl font-semibold">{s.heading}</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}