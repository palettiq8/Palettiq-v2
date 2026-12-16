"use server";

import { createClient } from "@/lib/supabase/server";

type SubmitFeedbackResult =
  | { success: true }
  | { success: false; error: string };

const ALLOWED_FEEDBACK_TYPES = new Set(["bug", "feature", "general", "other"]);
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 1000;

const INVALID_CATEGORY_ERROR = "Please select a valid feedback category.";
const EMPTY_MESSAGE_ERROR = "Please enter a message before submitting.";
const SHORT_MESSAGE_ERROR = `Please enter at least ${MIN_MESSAGE_LENGTH} characters so we can understand your feedback.`;
const LONG_MESSAGE_ERROR = `Please keep your message to ${MAX_MESSAGE_LENGTH} characters or fewer.`;
const SUBMISSION_ERROR =
  "Something went wrong while sending your feedback. Please try again.";

export async function submitFeedback(
  input: unknown,
): Promise<SubmitFeedbackResult> {
  if (typeof input !== "object" || input === null || Array.isArray(input)) {
    return { success: false, error: INVALID_CATEGORY_ERROR };
  }

  const { type, message } = input as Record<string, unknown>;

  if (typeof type !== "string" || !ALLOWED_FEEDBACK_TYPES.has(type)) {
    return { success: false, error: INVALID_CATEGORY_ERROR };
  }

  if (typeof message !== "string") {
    return { success: false, error: EMPTY_MESSAGE_ERROR };
  }

  const trimmedMessage = message.trim();

  if (trimmedMessage.length === 0) {
    return { success: false, error: EMPTY_MESSAGE_ERROR };
  }

  if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
    return { success: false, error: SHORT_MESSAGE_ERROR };
  }

  if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    return { success: false, error: LONG_MESSAGE_ERROR };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("feedbacks").insert({
    type,
    message: trimmedMessage,
  });

  if (error) {
    console.error("Feedback submission failed.");

    return { success: false, error: SUBMISSION_ERROR };
  }

  return { success: true };
}
