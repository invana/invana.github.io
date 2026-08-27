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
