import { profile } from '../../data/site';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full">
      <div className="mx-auto flex max-w-4xl items-center justify-between border-t border-line px-6 py-8 text-sm text-content-muted">
        <p>
          © {currentYear} {profile.name}
        </p>

        <a href="#home" className="transition-colors hover:text-content-strong">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
