import Link from "next/link";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16">
      <header className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Hi, I'm Valeria Heredia Crespo.
        </h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl">
          I am a Master of Business and Science (MBS) graduate student at Rutgers University.
          My focus is blending intuitive, human-centered design with a creative, strategic, data-driven business mindset to build 
          solutions that are both highly usable and measurable.
        </p>
      </header>

      <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-6">
        Selected work
      </h2>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/work/${p.slug}`}
            className="group block rounded-xl border border-gray-200 p-6 hover:shadow-lg transition"
          >
            <div className="aspect-video bg-gray-100 rounded-lg mb-4" />
            <h3 className="text-xl font-semibold group-hover:underline">
              {p.title}
            </h3>
            <p className="mt-1 text-gray-600">{p.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}