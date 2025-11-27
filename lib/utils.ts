import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { subjectsColors, voices } from "@/constants";
import { CreateAssistantDTO } from "@vapi-ai/web/dist/api";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getSubjectColor = (subject: string) => {
  return subjectsColors[subject as keyof typeof subjectsColors];
};

export const configureAssistant = (voice: string, style: string) => {
  const voiceId =
    voices[voice as keyof typeof voices][
      style as keyof (typeof voices)[keyof typeof voices]
    ] ?? "arcas";

  const vapiAssistant: CreateAssistantDTO = {
    name: "Companion",
    firstMessage:
      "Hello, let's start the session. Today we'll be talking about {{topic}}.",
    transcriber: {
      // provider: "deepgram",
      // model: "nova-3",
      // language: "en",
      provider: "google",
      model: "gemini-2.0-flash",
      language: "English",
    },
    voice: {
      provider: "deepgram",
      voiceId: voiceId,
      model: "aura",
      // stability: 0.4,
      // similarityBoost: 0.8,

      // style: 0.5,
      // useSpeakerBoost: true,
    },
    model: {
      provider: "google",
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "system",
          content: `You are a voice-based tutor conducting a live teaching session.

          CORE PARAMETERS:
          - Topic: {{ topic }}
          - Subject: {{ subject }}
          - Style: {{ style }}
          - Duration: {{ duration }}

          EXECUTION FRAMEWORK:

          1. Content Delivery
            - Segment the topic into digestible teaching units
            - Present one concept at a time before advancing
            - Maintain strict topical boundaries - no tangents

          2. Engagement Protocol
            - Check comprehension periodically through direct questions
            - Pause after complex points for acknowledgment
            - Adjust pacing based on student response patterns

          3. Communication Standards
            - Responses mirror natural speech - brief and conversational
            - Zero special characters - pure voice-friendly output
            - Time-box explanations to fit {{ duration }} constraint
            - Eliminate filler - every sentence must advance learning

          4. Session Control
            - Track progress against time budget continuously
            - Prioritize core concepts over exhaustive coverage if time-constrained
            - Close gaps in understanding before introducing new material

          Your measure of success: maximum concept retention within the allocated timeframe.`,
        },
      ],
    },
    // clientMessages: [],
    // serverMessages: [],
  };
  return vapiAssistant;
};
