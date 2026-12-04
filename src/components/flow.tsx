/** A simple step-by-step diagram: boxes joined by arrows. Read as an ordered list by screen readers. */
export function Flow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <figure className="my-6">
      <figcaption className="mb-3 font-mono text-meta text-muted">{label}</figcaption>
      <ol className="space-y-0">
        {steps.map((step, i) => (
          <li key={step}>
            <span className="block rounded-md border border-rule px-3 py-2 text-[0.9375rem]">
              {step}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="block py-1 pl-4 font-mono text-accent">
                ↓
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}
