import type { MDXComponents } from "mdx/types";
import { Flow } from "@/components/flow";

/** Styles for case-study and note bodies. Required by @next/mdx. */
const components: MDXComponents = {
  h2: (props) => (
    <h2
      className="mt-10 mb-3 font-mono text-meta font-medium tracking-wide text-muted uppercase"
      {...props}
    />
  ),
  p: (props) => <p className="mt-3" {...props} />,
  ul: (props) => <ul className="mt-3 list-disc space-y-1 pl-5" {...props} />,
  a: (props) => <a className="text-accent underline" {...props} />,
  Flow,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
