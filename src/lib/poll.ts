import "server-only";

import { sql } from "./db";
import { POLL_CHOICES, type PollBoard, type PollChoice } from "./poll-shared";

export type { PollBoard, PollChoice };

// Keep the seeded, grouped options in the database as a separate poll.
const pollKey = (choice: PollChoice) => `individual:${choice}`;

export async function getPollBoard(): Promise<PollBoard> {
  const rows = await sql<{ choice: string; votes: number }>(
    `select choice, votes::int as votes from poll_votes`,
  );
  const counts = new Map(rows.map((row) => [row.choice, Number(row.votes)]));
  const choices = POLL_CHOICES.map((choice) => ({
    choice,
    votes: counts.get(pollKey(choice)) ?? 0,
    pct: 0,
  }));
  const total = choices.reduce((sum, item) => sum + item.votes, 0);
  for (const item of choices) {
    item.pct = total > 0 ? Math.round((item.votes / total) * 1000) / 10 : 0;
  }
  return { total, choices, savedUsd: Math.min(2_000_000_000, total * 50) };
}

export async function addPollVote(choice: PollChoice): Promise<PollBoard> {
  await sql(
    `insert into poll_votes (choice, votes) values ($1, 1)
     on conflict (choice) do update set votes = least(poll_votes.votes + 1, 2000000000)`,
    [pollKey(choice)],
  );
  return getPollBoard();
}
