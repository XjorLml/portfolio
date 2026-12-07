/**
 * A step diagram: numbered boxes joined by arrows, read as an ordered list by
 * screen readers. Used by the case-study bodies, which are archived for now.
 */
export function Flow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <figure className="card flow">
      <figcaption>{label}</figcaption>
      <ol>
        {steps.map((step) => (
          <li key={step}>
            <span className="step">{step}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
