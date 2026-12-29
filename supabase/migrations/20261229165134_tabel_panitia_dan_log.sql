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

create function tolak_ubah_audit_log() returns trigger
language plpgsql set search_path = '' as $$
begin
  raise exception 'audit_log hanya bisa ditambah';
end $$;

create trigger audit_log_hanya_tambah
  before update or delete or truncate on audit_log
  for each statement execute function tolak_ubah_audit_log();

alter table panitia enable row level security;
alter table audit_log enable row level security;

grant select on panitia to service_role;
grant select, insert on audit_log to service_role;