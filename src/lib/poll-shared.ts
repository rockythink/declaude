export const POLL_LABELS = {
  chatgpt: "ChatGPT",
  codex: "Codex",
  gemini: "Gemini",
  grok: "Grok",
  cursor: "Cursor",
  deepseek: "DeepSeek",
  qwen: "Qwen",
  kimi: "Kimi",
  glm: "GLM",
  minimax: "MiniMax",
  mistral: "Mistral",
  llama: "Llama",
  other: "Other",
} as const;
export type PollChoice = keyof typeof POLL_LABELS;
export const POLL_CHOICES = Object.keys(POLL_LABELS) as PollChoice[];

export type PollBoard = {
  total: number;
  choices: { choice: PollChoice; votes: number; pct: number }[];
  savedUsd: number;
};

export function isPollChoice(value: unknown): value is PollChoice {
  return typeof value === "string" && (POLL_CHOICES as readonly string[]).includes(value);
}
