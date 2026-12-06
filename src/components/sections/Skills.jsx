import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

const SKILL_GROUPS = [
  {
    label: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'Laravel', 'REST APIs', 'WebSockets / Socket.IO'],
  },
  {
    label: 'Mobile',
    items: ['React Native (Expo)'],
  },
  {
    label: 'Data & Cloud',
    items: ['MySQL', 'MongoDB', 'Redis', 'AWS (EC2, S3)', 'Git & CI/CD'],
  },
];

export default function Skills() {
  return (
    <Section id="skills">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-label text-content-muted">
          Skills
        </h2>

        <dl className="mt-6 divide-y divide-line border-y border-line">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid gap-2 py-4 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-6"
            >
              <dt className="text-sm font-semibold text-content-strong">{group.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line bg-card px-2.5 py-1 text-xs font-medium text-content"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
