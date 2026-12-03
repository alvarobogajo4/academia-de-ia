-- Cambio del 2026-12-03: contenido privado dentro del almacén "campus".
-- Antes, cualquier usuario con sesión podía leer TODO el almacén. Ahora, lo que está bajo privado/
-- (la guía personal de CV, privado/personal.js) solo lo leen los administradores (tabla admins).
-- Se pega en Supabase › SQL Editor y se ejecuta una vez. Después, ejecuta supabase/prueba-privado.sql.

drop policy if exists "alumnos leen el contenido" on storage.objects;
create policy "alumnos leen el contenido" on storage.objects
  for select to authenticated
  using (bucket_id = 'campus' and name not like 'privado/%');

drop policy if exists "admins leen lo privado" on storage.objects;
create policy "admins leen lo privado" on storage.objects
  for select to authenticated
  using (bucket_id = 'campus' and name like 'privado/%'
         and exists (select 1 from public.admins a where a.user_id = (select auth.uid())));
