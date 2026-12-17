import index from "../../policies/index.json";
import external from "./privacy-external.json";

type Policy = { route: string; app: string | null; name: string };
const policies = index as Policy[];
const here = new Map(policies.flatMap((p) => (p.app ? [[p.app, `/${p.route}/privacy/`] as const] : [])));

/** The app's privacy policy: the page on this site once it has moved here, else its old (Notion) page. */
export const privacyUrl = (slug: string): string | undefined => here.get(slug) ?? (external as Record<string, string | null>)[slug] ?? undefined;
