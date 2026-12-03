-- Multi-business version of the Emerson Mendoza app.
-- Additive and safe to run while the old site is live: the old em_* functions keep working
-- (they are scoped to Emerson below). Each business has a slug, an owner code (hashed) and a profile.

create table if not exists public.bz_businesses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$'),
  name text not null,
  code_hash text not null,
  profile jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.bz_businesses enable row level security;

create table if not exists public.bz_counters (
  business_id uuid not null references public.bz_businesses(id) on delete cascade,
  year int not null,
  n int not null default 0,
  primary key (business_id, year)
);
alter table public.bz_counters enable row level security;

-- Emerson = business #1 (fixed id so old functions/default can point at it)
insert into public.bz_businesses (id, slug, name, code_hash, profile)
select '00000000-0000-0000-0000-0000000000e1', 'emerson', 'Emerson Mendoza',
  (select value from public.em_config where key='code_hash'),
  $j$ {
  "short_name":"Emerson","pwa_name":"EM Panel","preset":"home",
  "country":"SV","country_name":"El Salvador","calling_code":"503","local_digits":8,
  "currency":"$","tax_name":{"es":"IVA","en":"VAT"},"tax_pct":13,
  "wa":"50360637322","phone_label":"+503 6063 7322",
  "colors":{"primary":"#14284B","accent":"#B8643A"},
  "logo_url":"logo-horizontal.png","logo_dark_url":"logo-horizontal-white.svg","icon_url":"logo.svg",
  "default_lang":"auto",
  "services":[{"es":"Cocinas","en":"Kitchens"},{"es":"Baños","en":"Bathrooms"},{"es":"Pisos y cerámica","en":"Floors & tile"},{"es":"Techos","en":"Roofing"},{"es":"Pintura","en":"Painting"},{"es":"Acabados","en":"Finishes"}],
  "options":[{"es":"Cocina","en":"Kitchen"},{"es":"Baño","en":"Bathroom"},{"es":"Pisos / cerámica","en":"Floors / tile"},{"es":"Techo","en":"Roof"},{"es":"Pintura","en":"Painting"},{"es":"Paredes / muros","en":"Walls"},{"es":"Ampliación","en":"Addition"},{"es":"Otro","en":"Other"}],
  "regions":["Ahuachapán","Cabañas","Chalatenango","Cuscatlán","La Libertad","La Paz","La Unión","Morazán","San Miguel","San Salvador","San Vicente","Santa Ana","Sonsonate","Usulután","Fuera de El Salvador / Outside El Salvador"],
  "region_label":{"es":"Departamento","en":"Department"},"place_label":{"es":"Municipio / colonia","en":"Town / neighborhood"},
  "t":{
    "es":{"tagline":"Remodelación de Casas · El Salvador","heroTitle":"Remodelamos tu casa con calidad y a tiempo.","heroSub":"Cocinas, baños, pisos, techos, pintura y acabados. Trabajo de calidad en todo El Salvador.",
      "waMsgGeneral":"¡Hola {n}! Quiero una cotización para un trabajo en mi casa.","waMsgJob":"¡Hola {n}! Vi el trabajo \"{t}\" y quiero una cotización para algo similar.","mHello":"¡Hola {n}! Quiero una cotización.",
      "lfWhat":"¿Qué quieres remodelar?","lfDetailsPh":"Ej. Cambiar cerámica del baño, unos 6 m²","mWhat":"Remodelar","titlePh":"Ej. Reparar techo de lámina","locationPh":"Ej. Santa Tecla, La Libertad",
      "footer":"Hecho en El Salvador 🇸🇻","bizType":"Remodelación de Casas",
      "defWarranty":"3 meses de garantía en mano de obra.","defIncl":"Mano de obra, materiales listados en esta propuesta, limpieza del área al finalizar.",
      "defExcl":"Permisos municipales, trabajos no descritos en esta propuesta, reparaciones ocultas descubiertas durante la obra (se cotizan aparte).",
      "defNotes":"Los precios pueden cambiar si cambia el alcance del trabajo. Materiales adicionales se cotizan por separado. El cliente da acceso al área de trabajo y a agua y electricidad."},
    "en":{"tagline":"Home Remodeling · El Salvador","heroTitle":"We remodel your home — quality work, on time.","heroSub":"Kitchens, bathrooms, floors, roofs, painting and finishes. Quality work across El Salvador.",
      "waMsgGeneral":"Hi {n}! I'd like a quote for some work at my home.","waMsgJob":"Hi {n}! I saw the job \"{t}\" and would like a quote for something similar.","mHello":"Hi {n}! I'd like a quote.",
      "lfWhat":"What do you want to remodel?","lfDetailsPh":"e.g. Replace bathroom tile, about 6 m²","mWhat":"Remodel","titlePh":"e.g. Fix sheet-metal roof","locationPh":"e.g. Santa Tecla, La Libertad",
      "footer":"Made in El Salvador 🇸🇻","bizType":"Home Remodeling",
      "defWarranty":"3-month warranty on labor.","defIncl":"Labor, materials listed in this proposal, cleanup of the work area when finished.",
      "defExcl":"Municipal permits, work not described in this proposal, hidden damage found during the work (quoted separately).",
      "defNotes":"Prices may change if the scope of work changes. Additional materials are quoted separately. Client provides access to the work area, water and electricity."}
  }} $j$::jsonb
where exists (select 1 from public.em_config where key='code_hash')
on conflict (id) do nothing;

-- proposal numbering continues from the old global sequence
insert into public.bz_counters(business_id, year, n)
select '00000000-0000-0000-0000-0000000000e1', extract(year from now())::int,
       case when s.is_called then s.last_value else 0 end
from public.em_proposal_seq s
on conflict do nothing;

-- every job / request belongs to a business (old rows and old functions default to Emerson)
alter table public.em_jobs add column if not exists business_id uuid not null
  default '00000000-0000-0000-0000-0000000000e1' references public.bz_businesses(id) on delete cascade;
alter table public.em_requests add column if not exists business_id uuid not null
  default '00000000-0000-0000-0000-0000000000e1' references public.bz_businesses(id) on delete cascade;
create index if not exists em_jobs_business_idx on public.em_jobs(business_id, created_at desc);
create index if not exists em_requests_business_idx on public.em_requests(business_id, created_at desc);

-- ---------- helpers (not callable from the browser) ----------
create or replace function public.bz_auth(p_slug text, p_code text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_id uuid; v_hash text;
begin
  select id, code_hash into v_id, v_hash from public.bz_businesses where slug = lower(coalesce(p_slug,''));
  if v_id is null or v_hash <> extensions.crypt(upper(coalesce(p_code,'')), v_hash) then
    perform pg_sleep(0.3);
    raise exception 'bad code';
  end if;
  return v_id;
end $$;

create or replace function public.bz_gen_code() returns text
language plpgsql security definer set search_path = '' as $$
declare alpha text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea := extensions.gen_random_bytes(10); c text := ''; i int;
begin
  for i in 0..9 loop c := c || substr(alpha, 1 + (get_byte(b,i) % 32), 1); end loop;
  return c;
end $$;

create or replace function public.bz_clean_profile(p jsonb, p_old jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  o jsonb := '{}'::jsonb; k text; v jsonb; e jsonb; arr jsonb; lang text; tk text;
  img_re text := '^data:image/(png|jpeg);base64,[A-Za-z0-9+/=]+$';
  tkeys text[] := array['tagline','heroTitle','heroSub','waCta','waMsgGeneral','waMsgJob','mHello','lfWhat','lfDetailsPh','mWhat','titlePh','locationPh','footer','bizType','defWarranty','defIncl','defExcl','defNotes','ourWork','noShared','likeThis','likeThisSub'];
  wa text; col text;
begin
  if p is null or jsonb_typeof(p) <> 'object' then raise exception 'bad profile'; end if;
  if length(p::text) > 600000 then raise exception 'profile too large'; end if;
  p_old := coalesce(p_old, '{}'::jsonb);

  wa := regexp_replace(coalesce(p->>'wa',''), '\D', '', 'g');
  if length(wa) < 7 or length(wa) > 15 then raise exception 'bad whatsapp'; end if;
  o := o || jsonb_build_object('wa', wa);

  foreach k in array array['short_name','pwa_name','country_name','phone_label','preset','default_lang','currency','country','calling_code'] loop
    if p ? k and jsonb_typeof(p->k) = 'string' then
      o := o || jsonb_build_object(k, left(p->>k, case k when 'phone_label' then 40 else 80 end));
    end if;
  end loop;
  if not (coalesce(o->>'default_lang','auto') in ('auto','es','en')) then o := o || '{"default_lang":"auto"}'; end if;
  if o ? 'calling_code' then o := o || jsonb_build_object('calling_code', regexp_replace(o->>'calling_code','\D','','g')); end if;
  o := o || jsonb_build_object('local_digits', least(12, greatest(4, coalesce(nullif(regexp_replace(coalesce(p->>'local_digits',''),'\D','','g'),'')::int, 8))));
  o := o || jsonb_build_object('tax_pct', least(30, greatest(0, coalesce(nullif(p->>'tax_pct','')::numeric, 0))));
  if jsonb_typeof(p->'tax_name') = 'object' then
    o := o || jsonb_build_object('tax_name', jsonb_build_object('es', left(coalesce(p->'tax_name'->>'es','IVA'),12), 'en', left(coalesce(p->'tax_name'->>'en','VAT'),12)));
  end if;

  -- colors
  o := o || jsonb_build_object('colors', jsonb_build_object(
    'primary', case when (p->'colors'->>'primary') ~ '^#[0-9a-fA-F]{6}$' then p->'colors'->>'primary' else '#14284B' end,
    'accent',  case when (p->'colors'->>'accent')  ~ '^#[0-9a-fA-F]{6}$' then p->'colors'->>'accent'  else '#B8643A' end));

  -- images: only small PNG/JPEG data URLs, or the value already stored
  foreach k in array array['logo_url','logo_dark_url','icon_url'] loop
    v := p->k;
    if v is not null and jsonb_typeof(v) = 'string' then
      if (v #>> '{}') = (p_old->>k) or ((v #>> '{}') ~ img_re and length(v #>> '{}') < 250000) then o := o || jsonb_build_object(k, v #>> '{}');
      else o := o || jsonb_build_object(k, ''); end if;
    end if;
  end loop;

  -- label pairs
  foreach k in array array['region_label','place_label'] loop
    if jsonb_typeof(p->k) = 'object' then
      o := o || jsonb_build_object(k, jsonb_build_object('es', left(coalesce(p->k->>'es',''),60), 'en', left(coalesce(p->k->>'en',''),60)));
    end if;
  end loop;

  -- services / options (bilingual lists)
  foreach k in array array['services','options'] loop
    if jsonb_typeof(p->k) = 'array' then
      select coalesce(jsonb_agg(jsonb_build_object('es', left(coalesce(x->>'es',''),80), 'en', left(coalesce(x->>'en',''),80))), '[]'::jsonb) into arr
      from (select x from jsonb_array_elements(p->k) with ordinality t(x, n) where jsonb_typeof(x) = 'object' and (coalesce(x->>'es','') <> '' or coalesce(x->>'en','') <> '') order by n limit 24) s;
      o := o || jsonb_build_object(k, arr);
    end if;
  end loop;
  if jsonb_typeof(p->'regions') = 'array' then
    select coalesce(jsonb_agg(left(x #>> '{}', 80)), '[]'::jsonb) into arr
    from (select x from jsonb_array_elements(p->'regions') with ordinality t(x, n) where jsonb_typeof(x) = 'string' and (x #>> '{}') <> '' order by n limit 80) s;
    o := o || jsonb_build_object('regions', arr);
  end if;

  -- text overrides
  if jsonb_typeof(p->'t') = 'object' then
    v := '{}'::jsonb;
    foreach lang in array array['es','en'] loop
      e := '{}'::jsonb;
      if jsonb_typeof(p->'t'->lang) = 'object' then
        foreach tk in array tkeys loop
          if jsonb_typeof(p->'t'->lang->tk) = 'string' then e := e || jsonb_build_object(tk, left(p->'t'->lang->>tk, 1200)); end if;
        end loop;
      end if;
      v := v || jsonb_build_object(lang, e);
    end loop;
    o := o || jsonb_build_object('t', v);
  end if;
  return o;
end $$;

revoke execute on function public.bz_auth(text,text), public.bz_gen_code(), public.bz_clean_profile(jsonb,jsonb) from public, anon, authenticated;

-- ---------- public functions ----------
create or replace function public.bz_public_business(p_slug text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('slug', slug, 'name', name, 'profile', profile) from public.bz_businesses where slug = lower(coalesce(p_slug,''));
$$;

create or replace function public.bz_slug_free(p_slug text) returns boolean
language sql stable security definer set search_path = '' as $$
  select not exists(select 1 from public.bz_businesses where slug = lower(coalesce(p_slug,'')));
$$;

create or replace function public.bz_create_business(p jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_slug text := lower(coalesce(p->>'slug','')); v_name text := btrim(coalesce(p->>'name','')); v_code text; v_prof jsonb;
begin
  if length(v_name) < 2 or length(v_name) > 80 then raise exception 'bad name'; end if;
  if v_slug !~ '^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$' or v_slug in ('admin','start','api','www','app','b','em','static','assets','login','signup','demo-admin') then raise exception 'bad slug'; end if;
  if exists(select 1 from public.bz_businesses where slug = v_slug) then raise exception 'slug taken'; end if;
  if (select count(*) from public.bz_businesses where created_at > now() - interval '1 hour') >= 20 then raise exception 'too many new businesses, try later'; end if;
  v_prof := public.bz_clean_profile(p->'profile', null);
  v_code := public.bz_gen_code();
  insert into public.bz_businesses(slug, name, code_hash, profile)
  values (v_slug, v_name, extensions.crypt(v_code, extensions.gen_salt('bf')), v_prof);
  return jsonb_build_object('slug', v_slug, 'code', v_code);
end $$;

create or replace function public.bz_public_jobs(p_slug text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('id',j.id,'title',j.title,'location',j.location,'caption',j.public_caption,
    'cover', coalesce(j.after_photos->0, j.before_photos->0)) order by j.created_at desc),'[]'::jsonb)
  from public.em_jobs j join public.bz_businesses b on b.id = j.business_id
  where j.shared and b.slug = lower(coalesce(p_slug,''));
$$;

create or replace function public.bz_public_job(p_slug text, p_id uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id',j.id,'title',j.title,'location',j.location,'caption',j.public_caption,
    'before_photos',j.before_photos,'after_photos',j.after_photos,'end_date',j.end_date)
  from public.em_jobs j join public.bz_businesses b on b.id = j.business_id
  where j.id = p_id and j.shared and b.slug = lower(coalesce(p_slug,''));
$$;

create or replace function public.bz_submit_request(p_slug text, p jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid; v_id uuid;
begin
  select id into v_biz from public.bz_businesses where slug = lower(coalesce(p_slug,''));
  if v_biz is null then raise exception 'unknown business'; end if;
  if (select count(*) from public.em_requests where business_id = v_biz and source='web' and created_at > now() - interval '10 minutes') > 30 then
    raise exception 'too many requests';
  end if;
  insert into public.em_requests(business_id,source,name,phone,what,when_text,depto,muni,details,job_ref,lang)
  values (v_biz,'web', left(p->>'name',80), left(p->>'phone',30), left(p->>'what',300), left(p->>'when_text',80),
          left(p->>'depto',80), left(p->>'muni',120), left(p->>'details',1500), left(p->>'job_ref',200), left(p->>'lang',5))
  returning id into v_id;
  return v_id;
end $$;

-- ---------- owner functions (need slug + owner code) ----------
create or replace function public.bz_check(p_slug text, p_code text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin perform public.bz_auth(p_slug, p_code); return true; exception when others then return false; end $$;

create or replace function public.bz_update_business(p_slug text, p_code text, p_name text, p_profile jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code); v_old jsonb; v_new jsonb;
begin
  if length(btrim(coalesce(p_name,''))) < 2 then raise exception 'bad name'; end if;
  select profile into v_old from public.bz_businesses where id = v_biz;
  v_new := public.bz_clean_profile(p_profile, v_old);
  update public.bz_businesses set name = left(btrim(p_name),80), profile = v_new, updated_at = now() where id = v_biz;
  return jsonb_build_object('slug', lower(p_slug), 'name', left(btrim(p_name),80), 'profile', v_new);
end $$;

create or replace function public.bz_rotate_code(p_slug text, p_code text) returns text
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code); v_new text := public.bz_gen_code();
begin
  update public.bz_businesses set code_hash = extensions.crypt(v_new, extensions.gen_salt('bf')), updated_at = now() where id = v_biz;
  return v_new;
end $$;

create or replace function public.bz_list_jobs(p_slug text, p_code text) returns setof public.em_jobs
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code);
begin return query select * from public.em_jobs where business_id = v_biz order by created_at desc; end $$;

create or replace function public.bz_save_job(p_slug text, p_code text, p_job jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code); v_id uuid; rc int;
begin
  v_id := nullif(p_job->>'id','')::uuid;
  if v_id is null then
    insert into public.em_jobs(business_id, title) values (v_biz, coalesce(p_job->>'title','')) returning id into v_id;
  end if;
  update public.em_jobs set
    title = coalesce(p_job->>'title',''), client = p_job->>'client', phone = p_job->>'phone',
    location = p_job->>'location', status = coalesce(p_job->>'status','pendiente'),
    price = coalesce(nullif(p_job->>'price','')::numeric,0),
    start_date = nullif(p_job->>'start_date','')::date, end_date = nullif(p_job->>'end_date','')::date,
    hours = coalesce(nullif(p_job->>'hours','')::numeric,0), notes = p_job->>'notes',
    materials = coalesce(p_job->'materials','[]'::jsonb),
    before_photos = coalesce(p_job->'before_photos','[]'::jsonb),
    after_photos = coalesce(p_job->'after_photos','[]'::jsonb),
    shared = coalesce((p_job->>'shared')::boolean,false), public_caption = p_job->>'public_caption',
    updated_at = now()
  where id = v_id and business_id = v_biz;
  get diagnostics rc = row_count;
  if rc = 0 then raise exception 'not found'; end if;
  return v_id;
end $$;

create or replace function public.bz_delete_job(p_slug text, p_code text, p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code);
begin delete from public.em_jobs where id = p_id and business_id = v_biz; end $$;

create or replace function public.bz_list_requests(p_slug text, p_code text) returns setof public.em_requests
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code);
begin return query select * from public.em_requests where business_id = v_biz order by created_at desc; end $$;

create or replace function public.bz_save_request(p_slug text, p_code text, p jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code); v_id uuid; v_prop jsonb; v_job uuid; v_n int; rc int;
begin
  v_id := nullif(p->>'id','')::uuid;
  if v_id is null then
    insert into public.em_requests(business_id, source) values (v_biz, 'manual') returning id into v_id;
  end if;
  v_job := nullif(p->>'job_id','')::uuid;
  if v_job is not null and not exists(select 1 from public.em_jobs where id = v_job and business_id = v_biz) then v_job := null; end if;
  v_prop := p->'proposal';
  if v_prop is not null and jsonb_typeof(v_prop)='object' and coalesce(v_prop->>'number','') = '' then
    insert into public.bz_counters(business_id, year, n) values (v_biz, extract(year from now())::int, 1)
    on conflict (business_id, year) do update set n = public.bz_counters.n + 1 returning public.bz_counters.n into v_n;
    v_prop := v_prop || jsonb_build_object('number', 'P-' || to_char(now(),'YYYY') || '-' || lpad(v_n::text,3,'0'));
  end if;
  update public.em_requests set
    name=p->>'name', phone=p->>'phone', what=p->>'what', when_text=p->>'when_text', depto=p->>'depto',
    muni=p->>'muni', details=p->>'details', status=coalesce(p->>'status','nueva'),
    proposal = case when jsonb_typeof(v_prop)='object' then v_prop else proposal end,
    job_id = v_job, updated_at=now()
  where id=v_id and business_id = v_biz;
  get diagnostics rc = row_count;
  if rc = 0 then raise exception 'not found'; end if;
  return v_id;
end $$;

create or replace function public.bz_delete_request(p_slug text, p_code text, p_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare v_biz uuid := public.bz_auth(p_slug, p_code);
begin delete from public.em_requests where id = p_id and business_id = v_biz; end $$;

-- ---------- keep the OLD em_* functions Emerson-only until they are removed ----------
create or replace function public.em_list_jobs(p_code text) returns setof public.em_jobs
language plpgsql security definer set search_path = '' as $$
begin
  if not public.em_check(p_code) then raise exception 'bad code'; end if;
  return query select * from public.em_jobs where business_id = '00000000-0000-0000-0000-0000000000e1' order by created_at desc;
end $$;
create or replace function public.em_list_requests(p_code text) returns setof public.em_requests
language plpgsql security definer set search_path = '' as $$
begin
  if not public.em_check(p_code) then raise exception 'bad code'; end if;
  return query select * from public.em_requests where business_id = '00000000-0000-0000-0000-0000000000e1' order by created_at desc;
end $$;
create or replace function public.em_public_jobs() returns jsonb
language sql stable security definer set search_path = '' as $$
  select public.bz_public_jobs('emerson');
$$;
create or replace function public.em_public_job(p_id uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
  select public.bz_public_job('emerson', p_id);
$$;
