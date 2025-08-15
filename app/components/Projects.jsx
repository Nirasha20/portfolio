import { profile } from "@/app/data/profile";
import SectionTitle from "./SectionTitle";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <SectionTitle title="Projects" subtitle="Selected work and practice" />
      <div className="grid md:grid-cols-2 gap-6">
        {profile.projects.map((p) => (
          <article key={p.name} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{p.name}</h3>
                <p className="mt-1 text-sm text-gray-700">{p.description}</p>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              {p.tags?.map((t) => (
                <span key={t} className="rounded bg-gray-100 px-2 py-1 text-gray-700 border border-gray-200">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 text-sm">
              {p.link ? (
                <a href={p.link} target="_blank" rel="noreferrer" className="text-cyan-700 hover:underline">Live</a>
              ) : null}
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noreferrer" className="text-gray-900 hover:underline">Code</a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}