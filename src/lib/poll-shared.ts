export const POLL_CHOICES = ["codex", "grok", "cursor", "gemini", "deepseek", "local"] as const;
export type PollChoice = (typeof POLL_CHOICES)[number];

export type PollBoard = {
  total: number;
  choices: { choice: PollChoice; votes: number; pct: number }[];
  savedUsd: number;
};

export function isPollChoice(value: unknown): value is PollChoice {
  return typeof value === "string" && (POLL_CHOICES as readonly string[]).includes(value);
}
