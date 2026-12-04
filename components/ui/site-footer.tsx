export function SiteFooter({ name }: { name: string }) {
  return (
    <footer className="surface-ink border-t border-on-ink/10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 font-display text-sm text-on-ink-soft sm:px-8">
        <p>© {new Date().getFullYear()} {name}</p>
        <a href="#top" className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-on-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
