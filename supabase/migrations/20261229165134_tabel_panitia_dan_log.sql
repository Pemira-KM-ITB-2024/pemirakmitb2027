create table panitia (
  id uuid primary key references auth.users (id),
  nama text not null
);

create table audit_log (
  id bigint generated always as identity primary key,
  waktu timestamptz not null default now(),
  panitia_id uuid not null references panitia (id),
  aksi text not null
);

alter table panitia enable row level security;
alter table audit_log enable row level security;

grant select on panitia to service_role;
grant select, insert on audit_log to service_role;