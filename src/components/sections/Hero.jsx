import { LuDownload, LuGithub, LuLinkedin, LuMail } from 'react-icons/lu';
import { profile, socials } from '../../data/site';
import Reveal from '../ui/Reveal';

const SOCIAL_ICONS = {
  github: LuGithub,
  linkedin: LuLinkedin,
  email: LuMail,
};

export default function Hero() {
  return (
    <section id="home" className="w-full">
      <Reveal className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
        <h1 className="font-display text-4xl font-bold tracking-tight text-content-strong sm:text-5xl">
          {profile.name}
        </h1>

        <p className="mt-3 text-base font-medium text-content-muted sm:text-lg">
          {profile.role} &middot; {profile.location}
        </p>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-content">
          Full Stack Developer with 3+ years of experience building production web and mobile
          applications—from marketplaces and real-time chat to scalable REST APIs using React, React
          Native, Node.js, and Laravel.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFile}
            type="application/pdf"
            rel="noopener"
            className="btn btn-primary"
          >
            <LuDownload className="text-base" aria-hidden="true" />
            Download Resume
          </a>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {socials.map((social) => {
              const Icon = SOCIAL_ICONS[social.id] ?? LuMail;
              const isExternal = social.id !== 'email';
              return (
                <a
                  key={social.id}
                  href={social.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer noopener' : undefined}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-content-muted transition-colors duration-200 hover:text-content-strong"
                >
                  <Icon className="text-base" aria-hidden="true" />
                  <span>{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
