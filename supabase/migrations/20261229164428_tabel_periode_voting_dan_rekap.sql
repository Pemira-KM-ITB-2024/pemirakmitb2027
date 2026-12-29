create table periode_voting (
  id boolean primary key default true check (id),
  status text not null default 'draft'
    check (status in ('draft', 'terjadwal', 'dijeda', 'ditutup', 'dipublikasikan')),
  mulai timestamptz,
  selesai timestamptz,
  check (status = 'draft' or (mulai is not null and selesai is not null)),
  check (selesai > mulai)
);
insert into periode_voting default values;

create table rekap (
  posisi_id text primary key,
  hasil jsonb not null
);

alter table periode_voting enable row level security;
alter table rekap enable row level security;

grant select, update on periode_voting to service_role;
grant select, insert on rekap to service_role;