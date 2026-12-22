create table if not exists poll_votes (
  choice text primary key,
  votes bigint not null default 0
);

insert into poll_votes (choice, votes) values
  ('codex', 1860),
  ('grok', 1420),
  ('cursor', 1280),
  ('gemini', 960),
  ('deepseek', 1740),
  ('local', 640)
on conflict (choice) do nothing;
