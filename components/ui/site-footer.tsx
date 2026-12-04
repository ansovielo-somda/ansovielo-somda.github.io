export function SiteFooter({ name }: { name: string }) {
  return (
    <footer className="border-t border-ink/15 bg-blue">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 font-sans text-sm text-ink-soft sm:px-8">
        <p>© {new Date().getFullYear()} {name}</p>
        <a href="#top" className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-ink">
          Back to top
        </a>
      </div>
    </footer>
  );
}
