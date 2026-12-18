-- ==========================================================
-- LB Solutions · Centro de control
-- Esquema de Supabase: clientes, cotizaciones, pedidos, ajustes y catálogo.
--
-- Cómo usarlo: en tu proyecto de Supabase abre SQL Editor,
-- pega todo este archivo y pulsa Run. Se puede volver a ejecutar.
-- ==========================================================

create extension if not exists pgcrypto;

-- ---------- Administradores ----------
-- Solo los usuarios que estén en esta tabla pueden ver y editar datos.
create table if not exists public.administradores (
  user_id uuid primary key references auth.users (id) on delete cascade,
  nombre text,
  created_at timestamptz not null default now()
);
alter table public.administradores enable row level security;

create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.administradores where user_id = auth.uid());
$$;

drop policy if exists "ver mi registro" on public.administradores;
create policy "ver mi registro" on public.administradores
  for select to authenticated using (user_id = auth.uid());

-- ---------- Clientes ----------
create table if not exists public.clientes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  empresa text,
  telefono text,
  email text,
  direccion text,
  ciudad text,
  notas text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.clientes enable row level security;

-- ---------- Documentos: cotizaciones y pedidos ----------
create sequence if not exists public.folio_cotizacion start 1000;
create sequence if not exists public.folio_pedido start 1000;

create table if not exists public.documentos (
  id uuid primary key default gen_random_uuid(),
  tipo text not null check (tipo in ('cotizacion', 'pedido')),
  folio integer,
  estado text not null default 'borrador',
  fecha date not null default current_date,
  vigencia_dias integer not null default 14,
  fecha_entrega date,
  cliente_id uuid references public.clientes (id) on delete set null,
  cliente jsonb not null default '{}'::jsonb,   -- copia de los datos del cliente al momento del documento
  partidas jsonb not null default '[]'::jsonb,  -- [{descripcion, detalle, cantidad, unidad, precio, descuento}]
  iva_tasa numeric(5, 4) not null default 0.16,
  subtotal numeric(12, 2) not null default 0,
  descuento numeric(12, 2) not null default 0,
  iva numeric(12, 2) not null default 0,
  total numeric(12, 2) not null default 0,
  anticipo numeric(12, 2) not null default 0,
  pagado numeric(12, 2) not null default 0,
  notas text,
  terminos text,
  origen_id uuid references public.documentos (id) on delete set null, -- cotización de la que salió el pedido
  created_by uuid default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tipo, folio)
);
alter table public.documentos enable row level security;
create index if not exists documentos_tipo_fecha on public.documentos (tipo, created_at desc);

-- Folio consecutivo por tipo (#1000, #1001…)
create or replace function public.asignar_folio()
returns trigger
language plpgsql
as $$
begin
  if new.folio is null then
    new.folio := case new.tipo
      when 'cotizacion' then nextval('public.folio_cotizacion')
      else nextval('public.folio_pedido')
    end;
  end if;
  return new;
end;
$$;

drop trigger if exists documentos_folio on public.documentos;
create trigger documentos_folio before insert on public.documentos
  for each row execute function public.asignar_folio();

-- updated_at automático
create or replace function public.tocar_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists documentos_updated on public.documentos;
create trigger documentos_updated before update on public.documentos
  for each row execute function public.tocar_updated_at();
drop trigger if exists clientes_updated on public.clientes;
create trigger clientes_updated before update on public.clientes
  for each row execute function public.tocar_updated_at();

-- ---------- Ajustes (datos de la empresa, banco, términos) ----------
create table if not exists public.ajustes (
  id integer primary key default 1 check (id = 1),
  datos jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.ajustes enable row level security;
insert into public.ajustes (id) values (1) on conflict (id) do nothing;

-- ---------- Catálogo editable ----------
-- Cada fila guarda un producto editado desde Ajustes → Catálogo.
-- id = el mismo id de js/data.js (se reemplaza ese producto) o uno nuevo (producto agregado).
-- datos = {nombre, categoria, resumen, precio, cobertura, etiqueta, img, specs, ideal}
create table if not exists public.productos (
  id text primary key,
  datos jsonb not null default '{}'::jsonb,
  visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.productos enable row level security;
drop trigger if exists productos_updated on public.productos;
create trigger productos_updated before update on public.productos
  for each row execute function public.tocar_updated_at();

-- El sitio público lee el catálogo sin iniciar sesión
drop policy if exists "catalogo publico" on public.productos;
create policy "catalogo publico" on public.productos
  for select to anon, authenticated using (true);
drop policy if exists "admins productos" on public.productos;
create policy "admins productos" on public.productos
  for all to authenticated using (public.es_admin()) with check (public.es_admin());
grant select on public.productos to anon;
grant select, insert, update, delete on public.productos to authenticated;

-- Fotos del catálogo (públicas para ver, solo administradores suben)
insert into storage.buckets (id, name, public)
values ('catalogo', 'catalogo', true)
on conflict (id) do update set public = true;

drop policy if exists "admins suben fotos" on storage.objects;
create policy "admins suben fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'catalogo' and public.es_admin());
drop policy if exists "admins cambian fotos" on storage.objects;
create policy "admins cambian fotos" on storage.objects
  for update to authenticated using (bucket_id = 'catalogo' and public.es_admin());
drop policy if exists "admins borran fotos" on storage.objects;
create policy "admins borran fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'catalogo' and public.es_admin());

-- ---------- Permisos: solo administradores ----------
drop policy if exists "admins clientes" on public.clientes;
create policy "admins clientes" on public.clientes
  for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "admins documentos" on public.documentos;
create policy "admins documentos" on public.documentos
  for all to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "admins ajustes" on public.ajustes;
create policy "admins ajustes" on public.ajustes
  for all to authenticated using (public.es_admin()) with check (public.es_admin());

revoke all on public.clientes, public.documentos, public.ajustes, public.administradores from anon;
revoke all on sequence public.folio_cotizacion, public.folio_pedido from anon;
grant select, insert, update, delete on public.clientes, public.documentos, public.ajustes to authenticated;
grant select on public.administradores to authenticated;
grant usage on sequence public.folio_cotizacion, public.folio_pedido to authenticated;

-- ==========================================================
-- Después de crear tu usuario en Authentication → Users,
-- dale acceso con (cambia el correo):
--
--   insert into public.administradores (user_id, nombre)
--   select id, 'Administrador' from auth.users where email = 'tu-correo@ejemplo.com';
-- ==========================================================
