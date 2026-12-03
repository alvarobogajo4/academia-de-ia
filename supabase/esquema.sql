-- Esquema de la academia en Supabase: progreso de cada usuario.
-- Se pega una vez en Supabase › SQL Editor › New query › Run.
-- Regla de oro: la clave pública va en la web; lo que protege los datos son estas reglas (RLS).

-- 1. Tabla: una fila por usuario con su progreso (la misma "instantánea" que progreso.json)
create table if not exists public.progreso (
  user_id       uuid primary key references auth.users (id) on delete cascade,  -- borrar la cuenta borra su progreso (RGPD)
  datos         jsonb not null default '{}'::jsonb,                              -- { version, actualizado, completadas, pasos }
  modificado_en timestamptz not null default now()                               -- cuándo se guardó en el servidor
);

-- 2. Encender las reglas por fila: sin una regla que lo permita, nadie lee ni escribe nada
alter table public.progreso enable row level security;

-- Solo los usuarios con sesión pueden siquiera intentar tocar la tabla (los anónimos, nada)
revoke all on public.progreso from anon;
grant select, insert, update, delete on public.progreso to authenticated;

-- 3. Reglas: cada usuario con sesión solo ve y toca SU fila
create policy "ver mi progreso" on public.progreso
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "crear mi progreso" on public.progreso
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "cambiar mi progreso" on public.progreso
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "borrar mi progreso" on public.progreso
  for delete to authenticated using ((select auth.uid()) = user_id);

-- 4. Sello de tiempo automático en cada cambio
create or replace function public.marcar_modificado()
returns trigger language plpgsql set search_path = '' as $$
begin
  new.modificado_en := now();
  return new;
end;
$$;

drop trigger if exists progreso_modificado on public.progreso;
create trigger progreso_modificado
  before update on public.progreso
  for each row execute function public.marcar_modificado();

-- =====================================================================
-- 5. Campus v5: progreso, actividad, objetivos y metas de cada alumno
-- (mismo patrón: una fila por usuario, cada uno solo ve y toca la suya)
-- =====================================================================
create table if not exists public.campus_progreso (
  user_id       uuid primary key references auth.users (id) on delete cascade,
  datos         jsonb not null default '{}'::jsonb,   -- { v, completadas, practica, pruebas, actividad, objetivos, metas }
  modificado_en timestamptz not null default now()
);
alter table public.campus_progreso enable row level security;
revoke all on public.campus_progreso from anon;
grant select, insert, update, delete on public.campus_progreso to authenticated;

create policy "ver mi campus" on public.campus_progreso
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "crear mi campus" on public.campus_progreso
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "cambiar mi campus" on public.campus_progreso
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "borrar mi campus" on public.campus_progreso
  for delete to authenticated using ((select auth.uid()) = user_id);

drop trigger if exists campus_modificado on public.campus_progreso;
create trigger campus_modificado
  before update on public.campus_progreso
  for each row execute function public.marcar_modificado();

-- =====================================================================
-- 6. Contenido protegido del campus
-- Las lecciones se guardan empaquetadas por módulo (mNN.js) en un almacén PRIVADO.
-- Leer: cualquier usuario con sesión (el registro es solo por invitación), salvo privado/ (solo administradores).
-- Publicar o actualizar: solo los administradores (tabla admins).
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('campus', 'campus', false)
on conflict (id) do update set public = false;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);
alter table public.admins enable row level security;
revoke all on public.admins from anon;
grant select on public.admins to authenticated;
create policy "saber si soy admin" on public.admins
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "alumnos leen el contenido" on storage.objects
  for select to authenticated using (bucket_id = 'campus' and name not like 'privado/%');
-- privado/ (la guía personal de CV): solo administradores. Cambio del 2026-12-03 (supabase/privado.sql).
create policy "admins leen lo privado" on storage.objects
  for select to authenticated
  using (bucket_id = 'campus' and name like 'privado/%'
         and exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins publican contenido" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'campus' and exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
create policy "admins actualizan contenido" on storage.objects
  for update to authenticated
  using (bucket_id = 'campus' and exists (select 1 from public.admins a where a.user_id = (select auth.uid())))
  with check (bucket_id = 'campus' and exists (select 1 from public.admins a where a.user_id = (select auth.uid())));

-- El primer usuario del proyecto (el creador del campus) es el administrador
insert into public.admins (user_id)
select id from auth.users order by created_at limit 1
on conflict do nothing;
