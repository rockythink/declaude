create table if not exists users (
  id text primary key,
  username text not null,
  username_lower text not null unique,
  email text,
  password_hash text not null,
  is_system boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists sessions_user_id_idx on sessions (user_id);
create index if not exists sessions_expires_at_idx on sessions (expires_at);

create table if not exists posts (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  body text not null,
  tag text,
  upvote_count integer not null default 0,
  reply_count integer not null default 0,
  is_pinned boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists posts_created_at_idx on posts (created_at desc);
create index if not exists posts_upvote_count_idx on posts (upvote_count desc, created_at desc);
create index if not exists posts_tag_idx on posts (tag);

create table if not exists replies (
  id text primary key,
  post_id text not null references posts(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists replies_post_id_idx on replies (post_id, created_at);

create table if not exists upvotes (
  user_id text not null references users(id) on delete cascade,
  post_id text not null references posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

create table if not exists rate_events (
  id text primary key,
  bucket text not null,
  created_at timestamptz not null default now()
);

create index if not exists rate_events_bucket_idx on rate_events (bucket, created_at);

create table if not exists app_secrets (
  name text primary key,
  value text not null,
  created_at timestamptz not null default now()
);

insert into users (id, username, username_lower, email, password_hash, is_system)
values (
  'system-boycott-wall',
  '抵制墙',
  '抵制墙',
  null,
  '!',
  true
)
on conflict (id) do nothing;

insert into posts (id, user_id, body, tag, is_pinned)
values (
  'system-welcome-post',
  'system-boycott-wall',
  '这里是独立的消费者批评与抵制社区。你可以公开批评达里奥·阿莫代伊与 Anthropic，分享封号、退款、地区限制和客服体验，也可以只是把火气写下来。批评、抵制和泄愤都欢迎。禁止人肉搜索与公开他人隐私，禁止暴力威胁，禁止违法内容。本站与 Anthropic 无任何关联。',
  null,
  true
)
on conflict (id) do nothing;
