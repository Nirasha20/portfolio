import Image from "next/image";
import avatar from "@/public/avatar.svg";
import { profile } from "@/app/data/profile";

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-cyan-50 to-white border-b border-gray-200">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm uppercase tracking-widest text-cyan-700 font-semibold">{profile.role}</p>
          <h1 className="mt-2 text-3xl md:text-5xl font-bold text-gray-900">{profile.name}</h1>
          <p className="mt-4 text-gray-700 leading-relaxed">{profile.summary}</p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            {profile.links.github && (
              <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-md bg-gray-900 text-white px-3 py-1.5 hover:bg-black">GitHub</a>
            )}
            {profile.links.linkedin && (
              <a href={profile.links.linkedin} target="_blank" rel="noreferrer" className="rounded-md border border-gray-900 text-gray-900 px-3 py-1.5 hover:bg-gray-900 hover:text-white">LinkedIn</a>
            )}
            {profile.links.website && (
              <a href={profile.links.website} target="_blank" rel="noreferrer" className="rounded-md border border-cyan-700 text-cyan-700 px-3 py-1.5 hover:bg-cyan-700 hover:text-white">Website</a>
            )}
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <Image src={avatar} alt="Avatar" className="w-40 h-40 md:w-56 md:h-56" />
        </div>
      </div>
    </section>
  );
}