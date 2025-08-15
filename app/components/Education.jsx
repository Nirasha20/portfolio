import { profile } from "@/app/data/profile";
import SectionTitle from "./SectionTitle";

export default function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <SectionTitle title="Education" subtitle="My academic background" />
      <div className="space-y-6">
        {profile.education.map((ed) => (
          <article key={ed.school} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">{ed.degree}</h3>
              <p className="text-sm text-gray-600">{ed.start} – {ed.end}</p>
            </div>
            <p className="text-sm text-gray-700 mt-1">{ed.school}</p>
            {ed.details ? <p className="text-sm text-gray-700 mt-2">{ed.details}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}