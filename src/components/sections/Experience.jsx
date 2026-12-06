import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const ACHIEVEMENTS = [
  'Built and scaled Djobzy, a global job portal and gig marketplace with dual-role employer and job seeker workflows.',
  'Implemented real-time messaging, secure escrow payment flows, and AI recommendation API integrations.',
  'Cut average API response times by 30% by adding composite MySQL indexes and eliminating N+1 queries.',
  'Improved Bonito page load speed by 35% and fixed 20+ responsive UI/UX bottlenecks across browsers.',
];

export default function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-label text-content-muted">
          Experience
        </h2>

        <article className="mt-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-base text-content-strong">
              <span className="font-semibold">Full Stack Developer</span>
              <span className="text-content-muted"> — ENATS technology LLP</span>
            </h3>
            <p className="text-sm text-content-muted">Oct 2023 — Present · Mumbai</p>
          </div>

          <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-content">
            {ACHIEVEMENTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-4 text-sm text-content-muted">
            Stack: React.js, React Native, Laravel, MySQL, JavaScript, REST APIs
          </p>
        </article>

        <div className="mt-10 border-t border-line pt-8">
          <h3 className="font-display text-sm font-semibold uppercase tracking-label text-content-muted">
            Education
          </h3>

          <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-base text-content-strong">
              <span className="font-semibold">B.Sc. in Information Technology</span>
              <span className="text-content-muted"> — Hinduja College, University of Mumbai</span>
            </p>
            <p className="text-sm text-content-muted">2020 — 2023 · GPA 9.2</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
