"use client";

import {
  LumiSurveyDock,
  LumiSurveyHttpError,
  type LumiSurveyTransport,
} from "@navikt/lumi-survey";
import { publicEnv } from "@/env-variables/publicEnv";
import type { FormVariant } from "@/forms/kartleggingssporsmal/formVariants/types/FormVariant";
import { intro, survey } from "./survey";

const transport: LumiSurveyTransport = {
  async submit(submission, options) {
    const res = await fetch(
      `${publicEnv.NEXT_PUBLIC_BASE_PATH}/api/lumi/feedback`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission.transportPayload),
        signal: options?.signal,
      },
    );

    if (!res.ok) {
      throw LumiSurveyHttpError.fromResponse(res);
    }
  },
};

interface Props {
  formVariant: FormVariant;
  isTextFieldVisible: boolean;
}

export const Lumi = ({ formVariant, isTextFieldVisible }: Props) => (
  <LumiSurveyDock
    intro={intro}
    surveyId="bro-kartleggingssporsmal"
    survey={survey}
    transport={transport}
    context={{
      tags: {
        skjemavariant: formVariant,
        textFieldVisible: isTextFieldVisible,
      },
    }}
  />
);
