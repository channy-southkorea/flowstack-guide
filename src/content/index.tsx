import type { ReactNode } from "react";
import { MakeVsZapier, makeVsZapierFaq } from "./make-vs-zapier";
import { ElevenLabsReview, elevenLabsFaq } from "./elevenlabs-review-pricing";
import { MeetGeekVsFireflies, meetGeekFaq } from "./meetgeek-vs-fireflies";
import { ReclaimReview, reclaimFaq } from "./reclaim-ai-review";
import { TimeTrackingStack, timeTrackingFaq } from "./remote-team-time-tracking";

export type FaqEntry = { q: string; a: string };

export type ContentEntry = {
  Body: () => ReactNode;
  faq?: FaqEntry[];
};

export const content: Record<string, ContentEntry> = {
  "make-vs-zapier": { Body: MakeVsZapier, faq: makeVsZapierFaq },
  "elevenlabs-review-pricing": { Body: ElevenLabsReview, faq: elevenLabsFaq },
  "meetgeek-vs-fireflies": { Body: MeetGeekVsFireflies, faq: meetGeekFaq },
  "reclaim-ai-review": { Body: ReclaimReview, faq: reclaimFaq },
  "remote-team-time-tracking": { Body: TimeTrackingStack, faq: timeTrackingFaq },
};
