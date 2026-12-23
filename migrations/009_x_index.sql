-- Only index public links. Never store oEmbed HTML or a local copy of the post.
create table if not exists x_index (
  id text primary key,
  handle text not null,
  lang text not null,
  topic text not null,
  posted_at timestamptz not null,
  checked_at timestamptz not null default now(),
  hidden boolean not null default false
);
create index if not exists x_index_recent on x_index(posted_at desc) where not hidden;
create index if not exists x_index_checks on x_index(checked_at) where not hidden;
