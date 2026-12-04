"use client";

import {
  type EventName,
  getAnalyticsInstance,
  type TaxonomyEvent,
} from "@navikt/nav-dekoratoren-moduler";
import { isLocalOrDemo } from "@/env-variables/envHelpers";

const logger = getAnalyticsInstance("bro-frontend");

export function logTaxonomyEvent<K extends EventName>(event: TaxonomyEvent<K>) {
  if (isLocalOrDemo) {
    console.log("Taxonomy event logged:", event);
    return;
  }

  logger(event.name, event.properties);
}
