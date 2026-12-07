import z from "zod";
import { fieldSchemas } from "../../fieldSchemas/fieldSchemas";
import type { KartleggingsspormalFormFieldId } from "../../questions/allQuestions";
import { defineVariantConfig } from "../types/FormVariantConfig";

export const flervalgV4Config = defineVariantConfig({
  formFields: [
    {
      fieldId: "mulighetForTilbakeTilJobbenFlervalg",
      isRequired: true,
    },
    {
      fieldId: "arbeidsgiverFaarDuOppfolgingFlervalg",
      isRequired: true,
    },
    {
      fieldId: "naarTilbakeTilJobbenIntervallFlervalg",
      isRequired: true,
    },
    {
      fieldId: "naarTilbakeHvorforMerEnnSeksManederFlervalg",
      isRequired: true,
      conditionallyAddIf: (formValues) =>
        formValues.naarTilbakeTilJobbenIntervallFlervalg === "6_til_8_mnd",
    },
    {
      fieldId: "naarTilbakeHvorforNiManederEllerMerFlervalg",
      isRequired: true,
      conditionallyAddIf: (formValues) =>
        formValues.naarTilbakeTilJobbenIntervallFlervalg === "9_mnd_eller_mer",
    },
  ],
  validationSchema: z.object({
    mulighetForTilbakeTilJobbenFlervalg:
      fieldSchemas.mulighetForTilbakeTilJobbenFlervalg,
    arbeidsgiverFaarDuOppfolgingFlervalg:
      fieldSchemas.arbeidsgiverFaarDuOppfolgingFlervalg,
    naarTilbakeTilJobbenIntervallFlervalg:
      fieldSchemas.naarTilbakeTilJobbenIntervallFlervalg,
    naarTilbakeHvorforMerEnnSeksManederFlervalg:
      fieldSchemas.naarTilbakeHvorforMerEnnSeksManederFlervalg,
    naarTilbakeHvorforNiManederEllerMerFlervalg:
      fieldSchemas.naarTilbakeHvorforNiManederEllerMerFlervalg,
  } satisfies Partial<Record<KartleggingsspormalFormFieldId, z.ZodType>>),
});
