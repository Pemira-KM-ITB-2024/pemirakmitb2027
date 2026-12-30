alter table pemilih drop column jenjang;
alter table pemilih add column kode_nim text not null check (kode_nim ~ '^1[0-9]{4}$');