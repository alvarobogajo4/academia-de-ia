-- Prueba de seguridad: ¿puede un usuario ver o tocar el progreso de otro?
-- Se pega en Supabase › SQL Editor y se ejecuta. NO deja datos: termina con un error a propósito
-- (el mensaje es el resultado) y Postgres deshace todo lo que hizo el bloque.
-- Resultado correcto: A ve 1 · B ve 0 · B cambia 0 · B crea a nombre de otro: bloqueado.
do $$
declare
  a uuid := gen_random_uuid();   -- usuario A (tiene progreso)
  b uuid := gen_random_uuid();   -- usuario B (el "curioso")
  c uuid := gen_random_uuid();   -- usuario C (sin progreso todavía)
  ve_a int; ve_b int; cambia_b int; crea_b text := 'PERMITIDO (¡mal!)';
begin
  insert into auth.users (id, email) values (a, 'a@prueba.test'), (b, 'b@prueba.test'), (c, 'c@prueba.test');
  insert into public.progreso (user_id, datos) values (a, '{"completadas":["leccion-secreta"]}');

  -- Ahora somos B, con su sesión (igual que llegaría desde la web)
  perform set_config('request.jwt.claims', json_build_object('sub', b, 'role', 'authenticated')::text, true);
  set local role authenticated;
  select count(*) into ve_b from public.progreso;                         -- ¿ve la fila de A?
  update public.progreso set datos = '{}' where user_id = a;              -- ¿puede cambiarla?
  get diagnostics cambia_b = row_count;
  begin
    insert into public.progreso (user_id, datos) values (c, '{}');       -- ¿puede crear filas a nombre de otro?
  exception when others then crea_b := 'bloqueado (' || sqlerrm || ')';
  end;

  -- Ahora somos A
  perform set_config('request.jwt.claims', json_build_object('sub', a, 'role', 'authenticated')::text, true);
  select count(*) into ve_a from public.progreso;
  reset role;

  raise exception 'RESULTADO · A ve % fila(s) · B ve % · B cambia % · B crea a nombre de otro: %', ve_a, ve_b, cambia_b, crea_b;
end $$;
