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
