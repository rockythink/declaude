create table if not exists bonk_countries (
  code text primary key,
  taps bigint not null default 0
);
