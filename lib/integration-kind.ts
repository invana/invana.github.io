/**
 * What kind of thing a directory entry is.
 *
 * The directory had one axis — `category` — doing two jobs at once, and it
 * broke the moment datasets were added (02-09-2026): FIBO is not a peer of
 * Neo4j the way Snowflake is. `kind` is the entity type, `category` stays the
 * visible grouping inside it.
 *
 *   connector       something Invana connects to and reads from
 *   model-provider  something Invana sends prompts to
 *   dataset         a published model or standard Invana aligns your model to
 *
 * Query languages are deliberately NOT a kind — see `lib/query-languages.ts`.
 *
 * Client-safe: `lib/integrations.ts` is `server-only`, the directory is a
 * Client Component.
 */
export type IntegrationKind = "connector" | "model-provider" | "dataset";

export const integrationKindOrder: IntegrationKind[] = [
  "connector",
  "model-provider",
  "dataset",
];

export const integrationKindLabels: Record<IntegrationKind, string> = {
  connector: "Connectors",
  "model-provider": "Model providers",
  dataset: "Datasets & standards",
};

/**
 * What a status *means* depends on the kind. "On the existing connector SPI" is
 * a true and useful sentence about JanusGraph and a meaningless one about
 * SNOMED, and shipping it under a standard would be the page claiming something
 * it cannot support.
 */
export const integrationKindNoun: Record<IntegrationKind, string> = {
  connector: "connector",
  "model-provider": "provider",
  dataset: "adapter",
};
