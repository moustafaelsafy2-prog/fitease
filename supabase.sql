create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text default 'user' check (role in ('user','admin')),
  goal text,
  diet text,
  allergies text,
  meals int,
  weight numeric,
  height numeric,
  activity text,
  created_at timestamp with time zone default now()
);

create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  calories int not null,
  macros jsonb not null,
  ingredients text[] not null,
  instructions text not null,
  created_by uuid references auth.users(id),
  created_at timestamp with time zone default now()
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  unique (user_id, recipe_id)
);

create table if not exists public.generation_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id),
  payload jsonb,
  created_at timestamp with time zone default now()
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamp with time zone default now()
);

create table if not exists public.site_settings (
  id int primary key default 1,
  logo_url text,
  hero_image_url text,
  brand_primary text default '#10b981',
  brand_secondary text default '#047857',
  ai_system_prompt text default 'You are a helpful nutrition AI that generates diverse, accurate Arabic recipes with precise macros.',
  ai_temperature numeric default 0.6,
  ai_language text default 'ar',
  ai_default_diet text default 'flexible',
  pricing jsonb default '{"free":{"dailyRecipes":3},"pro":{"trialDays":7}}'::jsonb,
  copy jsonb default '{"disclaimer":"هذه المعلومات لا تغني عن استشارة الطبيب."}'::jsonb,
  features jsonb default '{"weeklyPlans":false,"pdfExport":true,"favorites":true}'::jsonb,
  updated_at timestamptz default now()
);
insert into public.site_settings (id) values (1) on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.recipes enable row level security;
alter table public.favorites enable row level security;
alter table public.generation_logs enable row level security;
alter table public.site_settings enable row level security;

create policy if not exists "profiles self access" on public.profiles for select using ( auth.uid() = id );
create policy if not exists "profiles self upsert" on public.profiles for insert with check ( auth.uid() = id );
create policy if not exists "profiles self update" on public.profiles for update using ( auth.uid() = id );

create policy if not exists "recipes read all" on public.recipes for select using ( true );
create policy if not exists "recipes write admins" on public.recipes
  for all using ( exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin') )
  with check ( exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin') );

create policy if not exists "favorites owner" on public.favorites for select using ( user_id = auth.uid() );
create policy if not exists "favorites manage" on public.favorites for all using ( user_id = auth.uid() ) with check ( user_id = auth.uid() );

create policy if not exists "logs owner read" on public.generation_logs for select using ( user_id = auth.uid() );
create policy if not exists "logs insert any" on public.generation_logs for insert with check ( true );

create or replace function public.list_favorites_with_titles(uid uuid)
returns table(id uuid, recipe_id uuid, title text) language sql stable as $$
  select f.id, f.recipe_id, r.title
  from public.favorites f
  join public.recipes r on r.id = f.recipe_id
  where f.user_id = uid
  order by r.title
$$;
