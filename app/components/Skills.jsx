import { profile } from "@/app/data/profile";
import SectionTitle from "./SectionTitle";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-12 md:py-16 bg-gray-50 border-y border-gray-200">
      <SectionTitle title="Skills" subtitle="Technologies I use" />
      <ul className="flex flex-wrap gap-3">
        {profile.skills.map((skill) => (
          <li key={skill} className="rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-800 shadow-sm">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}