create table refund_cases (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  kind text not null check (kind in ('account', 'subscription', 'billing', 'other')),
  occurred_on date not null,
  requested_cents integer check (requested_cents between 1 and 10000000),
  updated_at timestamptz not null default now(),
  version integer not null default 1 check (version >= 1)
);

create table refund_entries (
  case_id text not null references refund_cases(id) on delete cascade,
  version integer not null,
  status text not null check (status in ('unfiled', 'pending', 'denied', 'partial', 'full')),
  refunded_cents integer check (refunded_cents >= 0),
  body text not null,
  created_at timestamptz not null default now(),
  primary key (case_id, version)
);

create index refund_cases_updated_idx on refund_cases (updated_at desc, id desc);
