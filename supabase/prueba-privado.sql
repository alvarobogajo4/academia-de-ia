-- Prueba de seguridad del contenido privado: ¿puede un alumno sin permisos de administrador leer privado/?
-- Se pega en Supabase › SQL Editor y se ejecuta DESPUÉS de supabase/privado.sql. NO deja datos: termina con un
-- error a propósito (el mensaje es el resultado) y Postgres deshace todo lo que hizo el bloque.
-- Resultado correcto: alumno ve lección 1 · alumno ve privado 0 · admin ve privado 1.
do $$
declare
  adm uuid := gen_random_uuid();   -- administrador de prueba
  alu uuid := gen_random_uuid();   -- alumno invitado de prueba
  alu_leccion int; alu_privado int; adm_privado int;
begin
  insert into auth.users (id, email) values (adm, 'admin@prueba.test'), (alu, 'alumno@prueba.test');
  insert into public.admins (user_id) values (adm);
  insert into storage.objects (bucket_id, name) values ('campus', 'mprueba-rls.js'), ('campus', 'privado/prueba-rls.js');

  -- Ahora somos el alumno, con su sesión
  perform set_config('request.jwt.claims', json_build_object('sub', alu, 'role', 'authenticated')::text, true);
  set local role authenticated;
  select count(*) into alu_leccion from storage.objects where bucket_id = 'campus' and name = 'mprueba-rls.js';
  select count(*) into alu_privado from storage.objects where bucket_id = 'campus' and name = 'privado/prueba-rls.js';

  -- Ahora somos el administrador
  perform set_config('request.jwt.claims', json_build_object('sub', adm, 'role', 'authenticated')::text, true);
  select count(*) into adm_privado from storage.objects where bucket_id = 'campus' and name = 'privado/prueba-rls.js';
  reset role;

  raise exception 'RESULTADO · alumno ve lección % · alumno ve privado % · admin ve privado %', alu_leccion, alu_privado, adm_privado;
end $$;
