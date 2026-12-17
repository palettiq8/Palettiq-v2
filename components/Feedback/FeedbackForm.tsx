"use client";

import { useState, type FormEvent } from "react";
import {
  Bug,
  CheckCircle2,
  HelpCircle,
  Lightbulb,
  MessageSquare,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { submitFeedback } from "@/app/actions/feedback";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";

interface FeedbackCategory {
  type: string;
  label: string;
  description: string;
  icon: LucideIcon;
}

const CATEGORIES: FeedbackCategory[] = [
  {
    type: "bug",
    label: "Report a Bug",
    description: "Something isn't working the way it should.",
    icon: Bug,
  },
  {
    type: "feature",
    label: "Request a Feature",
    description: "Suggest an idea or improvement you'd love to see.",
    icon: Lightbulb,
  },
  {
    type: "general",
    label: "General Feedback",
    description: "Share your thoughts about the overall experience.",
    icon: MessageSquare,
  },
  {
    type: "other",
    label: "Other",
    description: "Anything else you'd like to tell us.",
    icon: HelpCircle,
  },
];

const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 1000;

interface FeedbackFormProps {
  initialType?: string;
}

export function FeedbackForm({ initialType }: FeedbackFormProps) {
  const [selectedType, setSelectedType] = useState<string>(() => {
    const match = CATEGORIES.find((category) => category.type === initialType);

    return match ? match.type : CATEGORIES[0].type;
  });
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedCategory =
    CATEGORIES.find((category) => category.type === selectedType) ?? null;

  const trimmedMessage = message.trim();
  const isTooShort = trimmedMessage.length < MIN_MESSAGE_LENGTH;

  function handleSelect(type: string) {
    if (type === selectedType) return;

    setSelectedType(type);
    setError(null);
  }

  function resetForm() {
    setSelectedType(CATEGORIES[0].type);
    setMessage("");
    setError(null);
    setIsSubmitted(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting || !selectedCategory) return;

    if (trimmedMessage.length === 0) {
      setError("Please enter a message before submitting.");
      return;
    }

    if (isTooShort) {
      setError(
        `Please enter at least ${MIN_MESSAGE_LENGTH} characters so we can understand your feedback.`,
      );
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const result = await submitFeedback({
        type: selectedCategory.type,
        message: trimmedMessage,
      });

      if (!result.success) {
        setError(result.error);
        return;
      }

      setIsSubmitted(true);
    } catch {
      setError(
        "Something went wrong while sending your feedback. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 px-4 py-8 sm:space-y-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Feedback</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Help us improve Palettiq by sharing your thoughts, ideas, and issues.
          If reporting a bug, include the page URL and steps to reproduce it.
        </p>
      </div>

      {isSubmitted ? (
        <section className="rounded-xl border bg-card p-6 sm:p-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-6" />
            </div>

            <div className="space-y-1">
              <h2 className="text-base font-semibold tracking-tight">
                Thank you for your feedback
              </h2>
              <p className="text-sm text-muted-foreground">
                We&apos;ve received your message and will review it soon.
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              className="mt-2"
              onClick={resetForm}
            >
              Submit more feedback
            </Button>
          </div>
        </section>
      ) : (
        <>
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-base font-semibold tracking-tight">
                What would you like to share?
              </h2>
              <p className="text-sm text-muted-foreground">
                Choose the option that best describes your feedback.
              </p>
            </div>

            <div
              role="radiogroup"
              aria-label="Feedback category"
              className="overflow-hidden rounded-xl border bg-card"
            >
              {CATEGORIES.map((category, index) => {
                const Icon = category.icon;
                const isActive = selectedType === category.type;

                return (
                  <button
                    key={category.type}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => handleSelect(category.type)}
                    className={cn(
                      "group flex w-full items-center gap-4 p-4 text-left transition-colors sm:p-5",
                      index !== 0 && "border-t",
                      isActive ? "bg-muted" : "hover:bg-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-full transition-colors",
                        isActive
                          ? "bg-background text-foreground"
                          : "bg-muted text-muted-foreground group-hover:text-foreground",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>

                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span
                        className={cn(
                          "block text-sm font-medium",
                          isActive && "text-foreground",
                        )}
                      >
                        {category.label}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {category.description}
                      </span>
                    </span>

                    <span
                      aria-hidden
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                        isActive
                          ? "border-foreground"
                          : "border-border group-hover:border-muted-foreground/50",
                      )}
                    >
                      {isActive && (
                        <span className="size-2.5 rounded-full bg-foreground" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {selectedCategory && (
            <section className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-base font-semibold tracking-tight">
                  Your message
                </h2>
                <p className="text-sm text-muted-foreground">
                  Sending as{" "}
                  <span className="font-medium text-foreground">
                    {selectedCategory.label}
                  </span>
                  .
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-xl border bg-card p-5 sm:p-6"
              >
                <div className="space-y-2">
                  <Label htmlFor="feedback-message">Message</Label>

                  <Textarea
                    id="feedback-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    placeholder="Tell us a bit more about your feedback..."
                    maxLength={MAX_MESSAGE_LENGTH}
                    rows={6}
                    autoFocus
                    disabled={isSubmitting}
                    aria-invalid={Boolean(error)}
                  />

                  <div className="flex items-center justify-between gap-3">
                    {error ? (
                      <p className="text-sm text-destructive" role="alert">
                        {error}
                      </p>
                    ) : (
                      <span />
                    )}

                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      {message.length}/{MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isSubmitting}
                    onClick={resetForm}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    disabled={isSubmitting || trimmedMessage.length === 0}
                  >
                    {isSubmitting ? (
                      <>
                        <Spinner />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        Send feedback
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </section>
          )}
        </>
      )}
    </div>
  );
}
