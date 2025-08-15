import { profile } from "@/app/data/profile";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <SectionTitle title="About" subtitle="Who I am and what I do" />
      <div className="prose prose-slate max-w-none">
        <p>
          {profile.summary}
        </p>
        <p>
          I am currently based in {profile.location}. I enjoy learning new technologies and applying them to solve real problems. I focus on writing clean, maintainable code and collaborating effectively.
        </p>
      </div>
    </section>
  );
}