import { profile } from "@/app/data/profile";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-12 md:py-16 bg-gray-50 border-t border-gray-200">
      <SectionTitle title="Contact" subtitle="Get in touch" />
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-2 text-sm">
          <p className="text-gray-700"><span className="font-medium text-gray-900">Email:</span> <a href={`mailto:${profile.email}`} className="text-cyan-700 hover:underline">{profile.email}</a></p>
          {profile.phone ? (
            <p className="text-gray-700"><span className="font-medium text-gray-900">Phone:</span> {profile.phone}</p>
          ) : null}
          <div className="flex gap-4 mt-3">
            {profile.links.github && <a className="text-gray-900 hover:underline" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>}
            {profile.links.linkedin && <a className="text-gray-900 hover:underline" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {profile.links.website && <a className="text-gray-900 hover:underline" href={profile.links.website} target="_blank" rel="noreferrer">Website</a>}
          </div>
        </div>
        <form className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <div className="grid grid-cols-1 gap-4">
            <input className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600" placeholder="Your name" />
            <input type="email" className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-600" placeholder="Your email" />
            <textarea className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm h-28 resize-y focus:outline-none focus:ring-2 focus:ring-cyan-600" placeholder="Your message" />
          </div>
          <button type="button" className="mt-4 rounded-md bg-gray-900 text-white px-4 py-2 text-sm hover:bg-black">
            Send (stub)
          </button>
        </form>
      </div>
      <p className="mt-8 text-xs text-gray-500">Form is a static stub. Hook it to an API route or service (e.g., Formspree) to make it functional.</p>
    </section>
  );
}