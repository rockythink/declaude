create table if not exists bonk_totals (
  id integer primary key,
  taps bigint not null default 0
);

insert into bonk_totals (id, taps)
values (1, 0)
on conflict (id) do nothing;

create table if not exists bonk_regions (
  region text primary key,
  taps bigint not null default 0
);
