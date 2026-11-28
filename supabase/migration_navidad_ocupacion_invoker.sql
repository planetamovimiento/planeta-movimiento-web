-- ═══════════════════════════════════════════════════════════════════════════
-- Fábrica de Papá Noel · quitar SECURITY DEFINER de la vista navidad_ocupacion
-- ═══════════════════════════════════════════════════════════════════════════
-- Aviso CRÍTICO del asesor de Supabase: la vista se ejecutaba con los permisos
-- de su creador (postgres) y saltaba el RLS de navidad_reservas, así que
-- cualquiera con la anon key podía leerla por la API.
--
-- La web NO necesita acceso público: la página /fabrica-de-papa-noel y el panel
-- leen la ocupación en el servidor con la clave service-role
-- (lib/navidad/store.ts, app/admin/navidad/actions.ts), que ignora RLS.
-- Por eso basta con que la vista respete el RLS de quien consulta y cerrar la
-- puerta a anon/authenticated. Las plazas libres se siguen viendo igual.
--
-- Ejecutar UNA vez en el SQL Editor de Supabase. Es idempotente y reversible
-- (alter view navidad_ocupacion set (security_invoker = false) para volver atrás).

-- 1. La vista aplica el RLS de quien consulta (anon → 0 filas; service-role → todo).
alter view public.navidad_ocupacion set (security_invoker = true);

-- 2. Nadie de fuera la lee por la API; solo el servidor.
revoke all on public.navidad_ocupacion from anon, authenticated;
grant select on public.navidad_ocupacion to service_role;

-- 3. Las funciones de reserva/aforo tampoco se llaman desde el navegador.
--    (search_path fijo: cierra también el aviso «Function Search Path Mutable».)
alter function public.navidad_reservar(uuid, text, text, text, text, text, int, int, int, int, text, int, int, int, text, int)
  set search_path = public;
alter function public.navidad_set_aforo(uuid, int) set search_path = public;

revoke execute on function public.navidad_reservar(uuid, text, text, text, text, text, int, int, int, int, text, int, int, int, text, int)
  from public, anon, authenticated;
revoke execute on function public.navidad_set_aforo(uuid, int) from public, anon, authenticated;
grant execute on function public.navidad_reservar(uuid, text, text, text, text, text, int, int, int, int, text, int, int, int, text, int)
  to service_role;
grant execute on function public.navidad_set_aforo(uuid, int) to service_role;

-- Comprobación (debe devolver {security_invoker=true}):
-- select relname, reloptions from pg_class where relname = 'navidad_ocupacion';
