create table if not exists reactions (
  user_id text not null references users(id) on delete cascade,
  post_id text not null references posts(id) on delete cascade,
  kind text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id, kind)
);

create index if not exists reactions_post_id_idx on reactions (post_id, kind);

update posts
set body = '经本墙安全委员会（自封）慎重决定：这里是独立恶搞与消费者批评社区，专门接待被「太安全了」劝退的人。欢迎模仿官话、吐槽封号退款、给帖子盖章。本站与 Anthropic、达里奥及任何官方客服均无关联。禁止人肉、禁止威胁、禁止违法内容。对话可以继续，退款神话请自行想象。'
where id = 'system-welcome-post';
