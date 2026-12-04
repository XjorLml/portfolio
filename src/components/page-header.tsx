/** Title block shared by inner pages. */
export function PageHeader({ title, intro }: { title: string; intro?: React.ReactNode }) {
  return (
    <header className="pt-section">
      <h1 className="text-hero font-semibold">{title}</h1>
      {intro && <p className="mt-4 max-w-[60ch] text-lead text-muted">{intro}</p>}
    </header>
  );
}
