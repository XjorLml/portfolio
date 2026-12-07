import type { MDXComponents } from "mdx/types";
import { Flow } from "@/components/flow";

/**
 * Styles for case-study bodies. Required by @next/mdx. The case studies are
 * archived (see src/content/work.ts), so no page renders these for now.
 */
const components: MDXComponents = {
  h2: (props) => <h2 className="sec-title mt-8" {...props} />,
  p: (props) => <p className="mt-3" {...props} />,
  ul: (props) => <ul className="mt-3 list-disc space-y-1 pl-5" {...props} />,
  Flow,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
