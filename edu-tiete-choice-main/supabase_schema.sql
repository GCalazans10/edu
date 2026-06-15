-- ============================================================
-- EduAdapt — Schema SQL para Supabase
-- Cole este arquivo no SQL Editor do Supabase e execute.
-- ============================================================

-- Extensões
create extension if not exists "pgcrypto";

-- ============================================================
-- ENUMS
-- ============================================================
create type modalidade as enum ('presencial', 'hibrido', 'ead');
create type app_role as enum ('admin', 'student');

-- ============================================================
-- PROFILES (perfil do estudante)
-- ============================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  email text not null unique,
  cidade text,
  avatar_url text,
  bio text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create policy "Profiles são públicos para leitura" on public.profiles for select using (true);
create policy "Usuário edita o próprio perfil" on public.profiles for update using (auth.uid() = id);
create policy "Usuário insere o próprio perfil" on public.profiles for insert with check (auth.uid() = id);

-- ============================================================
-- USER ROLES
-- ============================================================
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role app_role not null default 'student',
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- ============================================================
-- FACULDADES
-- ============================================================
create table public.faculdades (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  cidade text not null,
  endereco text,
  latitude numeric,
  longitude numeric,
  site text,
  logo_url text,
  descricao text,
  created_at timestamptz not null default now()
);
alter table public.faculdades enable row level security;
create policy "Faculdades visíveis a todos" on public.faculdades for select using (true);
create policy "Admins gerenciam faculdades" on public.faculdades for all using (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- CURSOS
-- ============================================================
create table public.cursos (
  id uuid primary key default gen_random_uuid(),
  faculdade_id uuid not null references public.faculdades(id) on delete cascade,
  nome text not null,
  area text not null,            -- ex: 'Saúde', 'Tecnologia'
  modalidade modalidade not null default 'presencial',
  duracao_meses int,
  mensalidade numeric(10,2),
  descricao text,
  created_at timestamptz not null default now()
);
alter table public.cursos enable row level security;
create index on public.cursos (faculdade_id);
create index on public.cursos (area);
create policy "Cursos visíveis a todos" on public.cursos for select using (true);
create policy "Admins gerenciam cursos" on public.cursos for all using (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- QUIZ — perguntas, opções e resultados
-- ============================================================
create table public.quiz_perguntas (
  id uuid primary key default gen_random_uuid(),
  ordem int not null,
  pergunta text not null,
  multipla boolean not null default false
);
alter table public.quiz_perguntas enable row level security;
create policy "Perguntas visíveis" on public.quiz_perguntas for select using (true);

create table public.quiz_opcoes (
  id uuid primary key default gen_random_uuid(),
  pergunta_id uuid not null references public.quiz_perguntas(id) on delete cascade,
  texto text not null,
  area text not null,            -- área a que essa opção pontua
  peso int not null default 1
);
alter table public.quiz_opcoes enable row level security;
create policy "Opções visíveis" on public.quiz_opcoes for select using (true);

create table public.quiz_resultados (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  area_recomendada text not null,
  score int not null,
  detalhes jsonb,
  created_at timestamptz not null default now()
);
alter table public.quiz_resultados enable row level security;
create index on public.quiz_resultados (user_id);
create policy "Usuário vê os próprios resultados" on public.quiz_resultados for select using (auth.uid() = user_id);
create policy "Usuário insere os próprios resultados" on public.quiz_resultados for insert with check (auth.uid() = user_id);

-- ============================================================
-- FAVORITOS
-- ============================================================
create table public.favoritos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  curso_id uuid references public.cursos(id) on delete cascade,
  faculdade_id uuid references public.faculdades(id) on delete cascade,
  created_at timestamptz not null default now(),
  check (curso_id is not null or faculdade_id is not null)
);
alter table public.favoritos enable row level security;
create index on public.favoritos (user_id);
create policy "Usuário vê os próprios favoritos" on public.favoritos for select using (auth.uid() = user_id);
create policy "Usuário gerencia os próprios favoritos" on public.favoritos for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- CHAT — conversas e mensagens
-- ============================================================
create table public.conversas (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references auth.users(id) on delete cascade,
  user_b uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_a, user_b)
);
alter table public.conversas enable row level security;
create policy "Participantes veem a conversa" on public.conversas for select using (auth.uid() = user_a or auth.uid() = user_b);
create policy "Usuário cria conversa" on public.conversas for insert with check (auth.uid() = user_a or auth.uid() = user_b);

create table public.mensagens (
  id uuid primary key default gen_random_uuid(),
  conversa_id uuid not null references public.conversas(id) on delete cascade,
  remetente_id uuid not null references auth.users(id) on delete cascade,
  conteudo text not null,
  lida boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.mensagens enable row level security;
create index on public.mensagens (conversa_id, created_at);
create policy "Participantes leem mensagens" on public.mensagens for select using (
  exists (select 1 from public.conversas c where c.id = conversa_id and (auth.uid() = c.user_a or auth.uid() = c.user_b))
);
create policy "Remetente envia mensagem" on public.mensagens for insert with check (auth.uid() = remetente_id);

-- ============================================================
-- TRIGGER: cria profile ao criar usuário
-- ============================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, nome, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'nome', split_part(new.email, '@', 1)), new.email);
  insert into public.user_roles (user_id, role) values (new.id, 'student');
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();
