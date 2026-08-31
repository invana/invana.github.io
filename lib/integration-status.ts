/**
 * Integration support vocabulary. Kept out of `lib/integrations.ts` because that
 * module is `server-only` (it reads the filesystem), and the integrations
 * browser is a Client Component that needs these labels.
 *
 * Listing an integration is not a claim that it works — only `supported` is that
 * claim, and only where we have run it against a live instance.
 */
export type IntegrationStatus =
  | "supported"
  | "compatible"
  | "planned"
  | "requested";

export const integrationStatusOrder: IntegrationStatus[] = [
  "supported",
  "compatible",
  "planned",
  "requested",
];

export const integrationStatusLabels: Record<IntegrationStatus, string> = {
  supported: "Supported",
  compatible: "Compatible",
  planned: "Planned",
  requested: "Requested",
};

export const integrationStatusMeanings: Record<IntegrationStatus, string> = {
  supported: "Tested by us against a live instance.",
  compatible:
    "Works through a standard driver or an OpenAI-compatible endpoint. We have not tested it ourselves — tell us if you do.",
  planned: "On the roadmap, on the existing connector SPI.",
  requested:
    "Not on the roadmap. The connector SPI is open and we prioritise by demand — open an issue, or write one.",
};

/**
 * Rail-length version of the meanings above. The full sentence still runs on
 * every detail page; this is the filter rail's legend, where four meanings have
 * to sit in a 260px column without pushing the grid off the fold.
 */
export const integrationStatusShort: Record<IntegrationStatus, string> = {
  supported: "Tested by us against a live instance.",
  compatible: "Works through a standard driver. Untested by us.",
  planned: "On the roadmap, on the existing connector SPI.",
  requested: "Not on the roadmap. Prioritised by demand.",
};

/**
 * Directory sort order. What we have actually tested is what a visitor meets
 * first; alphabetical buried the five supported connectors among the eighteen
 * we have not run.
 */
export const integrationStatusRank: Record<IntegrationStatus, number> =
  Object.fromEntries(
    integrationStatusOrder.map((s, n) => [s, n])
  ) as Record<IntegrationStatus, number>;
