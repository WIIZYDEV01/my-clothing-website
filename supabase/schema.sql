-- Run this SQL in Supabase Dashboard → SQL Editor → New query → Run.
-- Creates profiles, products, cart_items with Row Level Security.

-- ─── Profiles (one row per auth user) ───────────────────────────────────────
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text default '',
  avatar_url text,
  phone text,
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by owner"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile row when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', '')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
-- PostgreSQL accepts EXECUTE FUNCTION (PG14+) or EXECUTE PROCEDURE for triggers.
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ─── Products ───────────────────────────────────────────────────────────────
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text default '',
  price numeric(10, 2) not null check (price >= 0),
  image_url text not null,
  category text not null check (category in ('men', 'women', 'children')),
  created_at timestamptz default now()
);

alter table public.products enable row level security;

create policy "Anyone can read products"
  on public.products for select
  using (true);

-- ─── Cart items (persisted when logged in) ─────────────────────────────────
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade not null,
  product_id uuid references public.products on delete cascade not null,
  quantity int not null check (quantity > 0),
  unique (user_id, product_id)
);

alter table public.cart_items enable row level security;

create policy "Users manage own cart"
  on public.cart_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- ─── Seed demo products (safe to re-run if you truncate products first) ─────
insert into public.products (name, description, price, image_url, category) values
  ('Oxford Shirt', 'Crisp cotton oxford shirt with relaxed tailoring.', 89.00,
   'https://images.unsplash.com/photo-1596755094514-f87e34085b87?w=600&q=80', 'men'),
  ('Merino Crewneck', 'Soft merino wool crewneck sweater.', 124.00,
   'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80', 'men'),
  ('Tailored Chinos', 'Straight-leg chinos with slight stretch.', 98.00,
   'https://images.unsplash.com/photo-1473966968600-fa801545beca?w=600&q=80', 'men'),
  ('Leather Sneakers', 'Minimal leather sneakers with cushioned sole.', 159.00,
   'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80', 'men'),
  ('Silk Wrap Dress', 'Bias-cut silk wrap dress for evening.', 189.00,
   'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80', 'women'),
  ('Cashmere Cardigan', 'Lightweight cashmere open cardigan.', 198.00,
   'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80', 'women'),
  ('Wide-Leg Trousers', 'High-rise wide-leg trousers in wool blend.', 112.00,
   'https://images.unsplash.com/photo-1581044770550-5412cfb9a5c1?w=600&q=80', 'women'),
  ('Linen Blouse', 'Breathable linen blouse with shell buttons.', 78.00,
   'https://images.unsplash.com/photo-1564257631407-4deb1f9de6a8?w=600&q=80', 'women'),
  ('Kids Denim Jacket', 'Soft denim jacket with playful patches.', 52.00,
   'https://images.unsplash.com/photo-1519457433-132ae490ab61?w=600&q=80', 'children'),
  ('Organic Tee Pack', 'Three-pack organic cotton tees.', 36.00,
   'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80', 'children'),
  ('Canvas Sneakers Kids', 'Lightweight canvas sneakers.', 42.00,
   'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=600&q=80', 'children'),
  ('Knit Beanie', 'Cozy knit beanie in merino blend.', 28.00,
   'https://images.unsplash.com/photo-1576871337632-b9faef02c951?w=600&q=80', 'children');
-- Re-run tip: delete from public.cart_items; delete from public.products; before re-seeding.
