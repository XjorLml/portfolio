import { StackCarousel } from "@/components/stack-carousel";
import { slugify, stack, stackIcons, stackMarks } from "@/content";

/** Where the icons are served from: one file, drawn once and reused by every tile (app/stack-icons.svg). */
const SPRITE = "/stack-icons.svg";

function Groups({ copy = false }: { copy?: boolean }) {
  return stack.map(({ group, items }, index) => (
    <li
      key={group}
      className={`stk-group${copy ? " stk-clone" : index === stack.length - 1 ? " stk-last" : ""}`}
      aria-hidden={copy || undefined}
    >
      <h3 className="stk-label">{group}</h3>
      <ul className="stk-tiles">
        {items.map((name) => (
          <li key={name} className="stk-tile">
            <span className="stk-icon">
              {stackIcons[name] ? (
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <use href={`${SPRITE}#${slugify(name)}`} />
                </svg>
              ) : (
                <span className="stk-mark" aria-hidden="true">
                  {stackMarks[name] ?? name.slice(0, 2)}
                </span>
              )}
            </span>
            <span className="stk-name">{name}</span>
          </li>
        ))}
      </ul>
    </li>
  ));
}

/**
 * What I work with: a carousel of icons, in seven groups. The strip is a
 * plain sideways scroller, so a swipe, the arrow keys and scripting-off all
 * work. The groups are rendered twice: the second copy is hidden from
 * everyone until the strip drifts, when it is what the loop runs onto.
 * Icons: Simple Icons (CC0). An item with no icon there is lettered.
 */
export function Stack() {
  return (
    <section className="band stk" id="stack" aria-labelledby="h-stack">
      <StackCarousel label={`Stack, in ${stack.length} groups. Scrolls sideways.`}>
        <Groups />
        <Groups copy />
      </StackCarousel>
    </section>
  );
}
