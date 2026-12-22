alter table posts add column if not exists lost_cents integer;
alter table posts add column if not exists unused_days integer;

create index if not exists posts_lost_cents_idx on posts (lost_cents);

update posts
set body = '本墙只认一件事：封号不退钱。收钱秒扣，付费周期没走完就封号，问就是无法退款。你可以写下被吞的美元和没用完的天数，给收据盖上「已收款 · 已封号 · 不退钱」。本站是独立恶搞与消费者批评社区，与 Anthropic、达里奥及任何官方客服均无关联。禁止人肉、禁止威胁、禁止违法内容。'
where id = 'system-welcome-post';
