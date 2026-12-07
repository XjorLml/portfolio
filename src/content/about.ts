import { z } from "zod";

/**
 * The About section: a few sentences in my own voice, one string per paragraph.
 *
 * It is empty until I write it. While it is empty, development shows a dashed
 * TODO box, and the published site leaves the section and its nav link out.
 */
export const about = z.array(z.string().trim().min(1)).parse([]);
