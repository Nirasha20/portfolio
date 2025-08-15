import { profile } from "@/app/data/profile";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-12 md:py-16 bg-gray-50 border-y border-gray-200">
      <SectionTitle title="Experience" subtitle="Where I've applied my skills" />
      <div className="space-y-6">
        {profile.experience.map((exp) => (
          <article key={exp.company} className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">{exp.role} — {exp.company}</h3>
              <p className="text-sm text-gray-600">{exp.start} – {exp.end}</p>
            </div>
            <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 space-y-1">
              {exp.bullets.map((b, idx) => (
                <li key={idx}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}