import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms — Lawrence Nwuzor",
  description:
    "The terms covering use of lawrencenwuzor.com, the writing published here, and the tools offered on it.",
  alternates: { canonical: "/terms" },
};

const sections = [
  {
    heading: "Using this site",
    body: "Read it, quote it, link to it. Do not scrape it wholesale, resell it, or present the writing as your own. Short excerpts with a link back are welcome and need no permission.",
  },
  {
    heading: "The writing",
    body: "Everything published here is my own work unless credited otherwise. It reflects my view at the time of writing, not a promise about the future, and it is not professional advice for your specific situation.",
  },
  {
    heading: "The tools",
    body: "Tools offered on this site are provided as they are. Some are experiments. They may change, break, or be retired. Where a tool collects an email address, that address is used to send what you asked for and nothing else.",
  },
  {
    heading: "Client work",
    body: "Client engagements are governed by their own written agreement. Nothing on this site modifies the terms of an active engagement, and work shown here is shown with permission or in a form that does not disclose client confidentiality.",
  },
  {
    heading: "Liability",
    body: "This site is provided without warranty. I am not liable for decisions made on the basis of what you read here. If a claim matters to your business, verify it against the primary source.",
  },
  {
    heading: "Changes",
    body: "These terms may change as the site changes. The current version always lives at this address.",
  },
];

export default function TermsPage() {
  return (
    <div className="px-6 lg:px-10 pt-32 pb-24">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[color:var(--color-solar-gold)] mb-6">
          Terms
        </p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl leading-[1.05] text-[color:var(--color-warm-off-white)] mb-6">
          The short version.
        </h1>
        <p className="text-base text-[color:var(--color-mute)] max-w-[56ch] mb-14">
          No dark patterns, no hidden clauses. Six paragraphs covering what you can
          do with this site, what it does not promise, and where the line sits.
        </p>

        <div className="space-y-10">
          {sections.map((section) => (
            <section key={section.heading} className="border-t border-[color:var(--color-line)] pt-6">
              <h2 className="font-display font-bold text-xl text-[color:var(--color-warm-off-white)] mb-3">
                {section.heading}
              </h2>
              <p className="text-base text-[color:var(--color-mute)] max-w-[64ch]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <p className="mt-14 font-mono text-xs uppercase tracking-[0.18em] text-[color:var(--color-mute)]">
          Questions about any of this: use the contact links on the home page.
        </p>
      </div>
    </div>
  );
}
