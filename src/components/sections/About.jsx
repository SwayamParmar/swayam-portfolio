import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

export default function About() {
  return (
    <Section id="about">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-label text-content-muted">
          About
        </h2>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-content">
          <p>
            I&apos;m a Full Stack Developer based in Mumbai with 3+ years of experience building
            production web and mobile apps. Most of my work focuses on real-time systems,
            marketplace workflows, API performance, and cross-platform mobile apps.
          </p>
          <p>
            I work across React, Next.js, React Native, Node.js, and Laravel, taking features from
            database design and REST APIs to clean, responsive interfaces. I graduated with a
            B.Sc. in Information Technology from Hinduja College, University of Mumbai (GPA 9.2).
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
