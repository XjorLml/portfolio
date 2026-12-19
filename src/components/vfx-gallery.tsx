"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { THEME_EVENT } from "@/lib/theme";
import {
  commonParams,
  createVfx,
  cssColor,
  effects,
  palettes,
  press,
  recipes,
  type Effect,
  type Palette,
  type Param,
  type Press,
  type Vfx,
} from "@/vfx";

type Value = number | boolean | string;
type Settings = Record<string, Value>;

const NONE: Settings = {};
const groups = [...new Set(effects.map((effect) => effect.group))];
const field = "h-9 rounded-lg border border-line bg-card px-2 text-sm text-ink";

/** The site's own colours, read from its CSS variables. A canvas cannot read them itself. */
function sitePalette(): Palette {
  const token = (name: string) => cssColor(`var(--${name})`);
  return {
    fill: token("card"),
    shade: token("soft"),
    line: token("violet"),
    accent: token("accent"),
    ink: token("ink"),
    paper: token("paper"),
  };
}

const show = (value: Value) =>
  typeof value === "number" ? String(Math.round(value * 1000) / 1000) : JSON.stringify(value);

/** The call that plays what is on screen: only the settings that differ from the defaults. */
function snippet(name: string, options: Settings): string {
  const entries = Object.entries(options);
  if (!entries.length) return `vfx.play("${name}", element);`;
  return `vfx.play("${name}", element, { ${entries.map(([key, value]) => `${key}: ${show(value)}`).join(", ")} });`;
}

function Control({
  name,
  param,
  value,
  onChange,
}: {
  name: string;
  param: Param;
  value: Value;
  onChange: (value: Value) => void;
}) {
  const label = <span className="w-20 shrink-0 text-sm font-semibold text-muted">{name}</span>;
  const readout = "w-14 shrink-0 text-right text-sm tabular-nums text-ink-2";

  if (param.kind === "number" || param.kind === "angle") {
    // An angle is kept in radians and shown in degrees.
    const degrees = param.kind === "angle";
    const shown = degrees ? Math.round((Number(value) * 180) / Math.PI) : Number(value);
    return (
      <label className="flex items-center gap-3">
        {label}
        <input
          className="min-w-0 flex-1 accent-(--violet)"
          type="range"
          min={degrees ? -360 : param.min}
          max={degrees ? 360 : param.max}
          step={degrees ? 5 : param.step}
          value={shown}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(degrees ? (next * Math.PI) / 180 : next);
          }}
        />
        <span className={readout}>{degrees ? `${shown}°` : show(shown)}</span>
      </label>
    );
  }
  if (param.kind === "bool") {
    return (
      <label className="flex items-center gap-3">
        {label}
        <input
          className="size-4 accent-(--violet)"
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked)}
        />
      </label>
    );
  }
  if (param.kind === "choice") {
    return (
      <label className="flex items-center gap-3">
        {label}
        <select className={`${field} min-w-0 flex-1`} value={String(value)} onChange={(event) => onChange(event.target.value)}>
          {param.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </label>
    );
  }
  return (
    <label className="flex items-center gap-3">
      {label}
      <input
        className={`${field} min-w-0 flex-1`}
        type="text"
        value={String(value)}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

/** Every effect in src/vfx, with a control for each of its settings. */
export function VfxGallery() {
  const vfx = useRef<Vfx | null>(null);
  const presses = useRef(new Map<HTMLElement, Press>());
  const stage = useRef<HTMLDivElement>(null);
  const [name, setName] = useState(effects[0].name);
  // Only what differs from an effect's defaults is kept, so the snippet stays short.
  const [edits, setEdits] = useState<Record<string, Settings>>({});
  const [common, setCommon] = useState<Settings>(NONE);
  const [paletteName, setPaletteName] = useState("site");
  const [timeScale, setTimeScale] = useState(1);
  const [copied, setCopied] = useState(false);

  const effect: Effect = effects.find((item) => item.name === name) ?? effects[0];
  const own = edits[name] ?? NONE;
  const options = useMemo(() => ({ ...own, ...common }), [own, common]);
  const code = snippet(name, options);

  useEffect(() => {
    const made = createVfx();
    const held = presses.current;
    vfx.current = made;
    for (const el of document.querySelectorAll<HTMLElement>("[data-recipe]")) held.set(el, press(made, el, { low: 0.7, wide: 0.3 }));
    return () => {
      for (const handle of held.values()) handle.dispose();
      held.clear();
      made.destroy();
      vfx.current = null;
    };
  }, []);

  useEffect(() => {
    const made = vfx.current;
    if (!made) return;
    const apply = () => {
      made.palette = paletteName === "site" ? sitePalette() : palettes[paletteName];
    };
    apply();
    made.timeScale = timeScale;
    if (paletteName !== "site") return;
    window.addEventListener(THEME_EVENT, apply);
    return () => window.removeEventListener(THEME_EVENT, apply);
  }, [paletteName, timeScale]);

  // Plays once whenever the effect or a setting changes, a moment after the last change.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (stage.current) vfx.current?.run(effect, stage.current, options as never);
    }, 140);
    return () => window.clearTimeout(timer);
  }, [effect, options, paletteName]);

  function change(target: "own" | "common", key: string, value: Value, fallback: Value) {
    const edit = (settings: Settings) => {
      const next = { ...settings };
      if (value === fallback) delete next[key];
      else next[key] = value;
      return next;
    };
    if (target === "common") setCommon(edit);
    else setEdits((all) => ({ ...all, [name]: edit(all[name] ?? NONE) }));
  }

  function reset() {
    setCommon(NONE);
    setEdits((all) => ({ ...all, [name]: NONE }));
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // The snippet is on screen to select by hand.
    }
  }

  return (
    <div className="band pb-8">
      <h1 className="band-title">VFX library</h1>
      <p className="band-intro">
        Every effect in <code>src/vfx</code>. Pick one, press the stage, and change its settings. The line under the
        stage is the call that plays what you see.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-muted">
          Palette
          <select className={field} value={paletteName} onChange={(event) => setPaletteName(event.target.value)}>
            <option value="site">this site</option>
            {Object.keys(palettes).map((key) => (
              <option key={key}>{key}</option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-muted">
          Clock
          <select className={field} value={timeScale} onChange={(event) => setTimeScale(Number(event.target.value))}>
            <option value={1}>full speed</option>
            <option value={0.5}>half speed</option>
            <option value={0.2}>slow motion</option>
          </select>
        </label>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-[13rem_minmax(0,1fr)]">
        <nav aria-label="Effects" className="grid content-start gap-4">
          {groups.map((group) => (
            <div key={group}>
              <h2 className="text-sm font-semibold capitalize text-muted">{group}</h2>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {effects
                  .filter((item) => item.group === group)
                  .map((item) => (
                    <li key={item.name}>
                      <button
                        type="button"
                        className="pill aria-pressed:border-ink aria-pressed:shadow-[3px_3px_0_var(--soft)]"
                        aria-pressed={item.name === name}
                        onClick={() => setName(item.name)}
                      >
                        {item.name}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="grid min-w-0 content-start gap-4">
          <div>
            <h2 className="sec-title">{effect.name}</h2>
            <p className="mt-1 text-ink-2">{effect.about}</p>
          </div>

          <div
            ref={stage}
            className="card grid h-80 cursor-crosshair place-items-end p-3"
            onPointerDown={(event) => vfx.current?.run(effect, { x: event.pageX, y: event.pageY }, options as never)}
          >
            <span className="text-sm text-muted">Press anywhere in here</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap !px-3 !py-2">{code}</code>
            <button type="button" className="pill" onClick={copy}>
              {copied ? "Copied" : "Copy"}
            </button>
            <button type="button" className="pill" onClick={reset}>
              Reset
            </button>
          </div>

          <div className="grid gap-x-8 gap-y-6 lg:grid-cols-2">
            <fieldset className="grid content-start gap-2.5">
              <legend className="mb-2.5 text-sm font-semibold text-ink">Its own settings</legend>
              {Object.entries(effect.params).map(([key, param]) => (
                <Control
                  key={`${name}-${key}`}
                  name={key}
                  param={param}
                  value={own[key] ?? param.value}
                  onChange={(value) => change("own", key, value, param.value)}
                />
              ))}
            </fieldset>
            <fieldset className="grid content-start gap-2.5">
              <legend className="mb-2.5 text-sm font-semibold text-ink">Settings every effect takes</legend>
              {Object.entries(commonParams).map(([key, param]) => (
                <Control
                  key={key}
                  name={key}
                  param={param}
                  value={common[key] ?? param.value}
                  onChange={(value) => change("common", key, value, param.value)}
                />
              ))}
            </fieldset>
          </div>
        </div>
      </div>

      <section className="mt-12" aria-labelledby="h-recipes">
        <h2 className="sec-title" id="h-recipes">
          Recipes
        </h2>
        <p className="max-w-xl text-ink-2">
          Several effects played together on one control, with the control itself squashing on a spring. Each is a
          short function in <code>src/vfx/recipes.ts</code> to copy and change.
        </p>
        <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <li key={recipe.name} className="grid justify-items-start gap-3">
              <button
                type="button"
                className={`sk-btn ${recipe.name === "impact" ? "primary" : ""}`}
                data-recipe={recipe.name}
                onClick={(event) => {
                  const el = event.currentTarget;
                  if (vfx.current) recipe.run(vfx.current, el, { press: presses.current.get(el) });
                }}
              >
                {recipe.name}
              </button>
              <p className="text-sm text-ink-2">{recipe.about}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
