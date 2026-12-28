create table pemilih (
  oid text primary key,
  jenjang text not null check (jenjang in ('sarjana', 'pascasarjana')),
  keresidenan text check (keresidenan in ('ganesha', 'jatinangor', 'cirebon')),
  has_voted boolean not null default false,
  check ((jenjang = 'sarjana') = (keresidenan is not null))
);

create table suara (
  id uuid primary key default gen_random_uuid(),
  posisi_id text not null,
  urutan text[] not null
);

alter table pemilih enable row level security;
alter table suara enable row level security;

grant select, insert, update on pemilih to service_role;
grant select, insert on suara to service_role;