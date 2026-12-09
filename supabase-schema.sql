-- ============================================================
-- 紫洋葱博客 · Supabase 数据库初始化
-- 使用方法：打开 Supabase 控制台 → SQL Editor → 粘贴全部 → Run
-- ============================================================

-- ------------------------------------------------------------
-- 1. 拉线记录表
-- ------------------------------------------------------------
create table if not exists public.stringing_records (
  id          bigint generated always as identity primary key,
  date        text        not null default '',
  racket      text        not null default '',
  brand       text        not null default '',
  line        text        not null default '',
  line_brand  text        not null default '',
  tension     text        not null default '',
  method      text        not null default '',
  note        text        not null default '',
  owner       text        not null default '',
  created_at  timestamptz not null default now()
);

create index if not exists idx_stringing_owner on public.stringing_records (owner);
create index if not exists idx_stringing_date  on public.stringing_records (created_at desc);

-- ------------------------------------------------------------
-- 2. 球线库存表
-- ------------------------------------------------------------
create table if not exists public.line_inventory (
  id          bigint generated always as identity primary key,
  brand       text        not null default '',
  model       text        not null default '',
  spec        text        not null default '',
  stock       integer     not null default 0,
  unit        text        not null default '根',
  note        text        not null default '',
  created_at  timestamptz not null default now()
);

create index if not exists idx_inventory_brand on public.line_inventory (brand);

-- ------------------------------------------------------------
-- 3. 开启行级安全（RLS）
--    个人博客只需"谁都能读、谁都能写"，不需要登录。
--    ⚠️ 如果以后要限制只有你能写，请改成基于登录的策略。
-- ------------------------------------------------------------
alter table public.stringing_records enable row level security;
alter table public.line_inventory    enable row level security;

-- 允许匿名读写（配合 anon key 使用）
drop policy if exists "stringing read"  on public.stringing_records;
drop policy if exists "stringing write" on public.stringing_records;
create policy "stringing read"  on public.stringing_records for select using (true);
create policy "stringing write" on public.stringing_records for all    using (true) with check (true);

drop policy if exists "inventory read"  on public.line_inventory;
drop policy if exists "inventory write" on public.line_inventory;
create policy "inventory read"  on public.line_inventory for select using (true);
create policy "inventory write" on public.line_inventory for all    using (true) with check (true);

-- ============================================================
-- 完成！接下来回到项目里配置 VITE_SUPABASE_URL 和 ANON_KEY
-- ============================================================
