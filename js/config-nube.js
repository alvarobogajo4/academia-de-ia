// Conexión con Supabase (cuentas propias y progreso en la nube).
// Estas dos claves son PÚBLICAS por diseño: van dentro de la web y cualquiera puede verlas.
// Lo que protege los datos son las reglas por fila (RLS) de supabase/esquema.sql.
// La clave secreta (sb_secret_…) y la contraseña de la base de datos NUNCA van aquí.
window.CONFIG_NUBE = {
  url: 'https://nnclltkayytvdhoeqxdi.supabase.co',
  clavePublica: 'sb_publishable_jUxSQxb-P0xO1AWPcmGx1Q_mXyQfrYN',
};
