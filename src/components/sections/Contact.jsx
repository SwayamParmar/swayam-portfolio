import { useEffect, useRef, useState } from 'react';
import { LuCheck, LuCopy } from 'react-icons/lu';
import { profile, socials } from '../../data/site';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const input = document.createElement('textarea');
        input.value = profile.email;
        input.setAttribute('readonly', '');
        input.style.position = 'absolute';
        input.style.left = '-9999px';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }

      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const linkedin = socials.find((item) => item.id === 'linkedin');
  const github = socials.find((item) => item.id === 'github');

  return (
    <Section id="contact">
      <Reveal>
        <h2 className="font-display text-sm font-semibold uppercase tracking-label text-content-muted">
          Contact
        </h2>

        <p className="mt-6 text-base leading-relaxed text-content">
          Open to full-time Full Stack and React Native roles. The fastest way to reach me is by
          email.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="text-sm font-semibold text-content-strong underline decoration-line underline-offset-4 transition-colors hover:decoration-content-strong"
          >
            {profile.email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-content-strong transition-colors hover:border-line-strong"
          >
            {copied ? (
              <>
                <LuCheck className="text-xs" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <LuCopy className="text-xs" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          {linkedin && (
            <a
              href={linkedin.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm font-medium text-content-muted transition-colors hover:text-content-strong"
            >
              LinkedIn ↗
            </a>
          )}

          {github && (
            <a
              href={github.href}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm font-medium text-content-muted transition-colors hover:text-content-strong"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
