-- JewelsPOC: one schema per site in "LumOU DB" (hanut_zahav, smadar).
-- Run once in the Supabase SQL editor. Safe to re-run.
-- Public: read active products. Only LumOriUriya@gmail.com can write (enforced by RLS).

do $$
declare s text;
begin
  foreach s in array array['hanut_zahav', 'smadar'] loop
    execute format('create schema if not exists %I', s);

    execute format($f$
      create table if not exists %I.products (
        id          bigint generated always as identity primary key,
        name        text not null,
        category    text not null check (category in ('rings','necklaces','earrings','bracelets')),
        metal       text not null default '',
        stone       text not null default '',
        price       integer not null check (price >= 0),
        tag         text not null default '',
        img         text not null default '',
        sort        integer not null default 0,
        active      boolean not null default true,
        created_at  timestamptz not null default now(),
        updated_at  timestamptz not null default now()
      )$f$, s);

    execute format('alter table %I.products enable row level security', s);

    execute format('drop policy if exists "public read active" on %I.products', s);
    execute format($f$create policy "public read active" on %I.products for select to anon, authenticated
      using (active or lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com')$f$, s);

    execute format('drop policy if exists "lumou admin write" on %I.products', s);
    execute format($f$create policy "lumou admin write" on %I.products for all to authenticated
      using (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com')
      with check (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com')$f$, s);

    execute format('grant usage on schema %I to anon, authenticated', s);
    execute format('grant select on %I.products to anon', s);
    execute format('grant select, insert, update, delete on %I.products to authenticated', s);
    execute format('grant usage on all sequences in schema %I to authenticated', s);
  end loop;
end $$;

-- Image buckets: one per site, public read, admin-only write.
insert into storage.buckets (id, name, public)
values ('hanut-zahav', 'hanut-zahav', true), ('smadar', 'smadar', true)
on conflict (id) do nothing;

drop policy if exists "jewels admin select" on storage.objects;
drop policy if exists "jewels admin insert" on storage.objects;
drop policy if exists "jewels admin update" on storage.objects;
drop policy if exists "jewels admin delete" on storage.objects;
create policy "jewels admin select" on storage.objects for select to authenticated
  using (bucket_id in ('hanut-zahav','smadar') and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');
create policy "jewels admin insert" on storage.objects for insert to authenticated
  with check (bucket_id in ('hanut-zahav','smadar') and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');
create policy "jewels admin update" on storage.objects for update to authenticated
  using (bucket_id in ('hanut-zahav','smadar') and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');
create policy "jewels admin delete" on storage.objects for delete to authenticated
  using (bucket_id in ('hanut-zahav','smadar') and lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com');

-- Seed the demo catalog into each schema (only if empty).
do $$
declare s text; has_rows boolean;
begin
  foreach s in array array['hanut_zahav', 'smadar'] loop
    execute format('select exists (select 1 from %I.products)', s) into has_rows;
    if not has_rows then
      execute format($f$
        insert into %I.products (name, category, metal, stone, price, tag, img, sort) values
        ('טבעת טיפה','rings','זהב לבן 18K','יהלום בחיתוך טיפה, 1.0 קראט',18900,'אירוסין','img/dark2.jpg',1),
        ('טבעת סוליטר הילה','rings','זהב לבן 14K','יהלום מרכזי 0.50 קראט',9800,'רב מכר','img/dark1.jpg',2),
        ('טבעת פרח יהלומים','rings','זהב לבן 18K','יהלומים 2.10 קראט',24500,'פריט יחיד','img/dark4.jpg',3),
        ('טבעת אמרלד קבושון','rings','פלטינה','אמרלד קולומביאני 5.42 קראט, יהלומי טריליון',68000,'מהדורה מוגבלת','img/ring1.jpg',4),
        ('טבעת קוקטייל ספירים','rings','זהב לבן 18K','אמרלד מרכזי, ספירים כחולים ויהלומים',54000,'תכשיט עילית','img/ring3.jpg',6),
        ('קולייה אקוומרין','necklaces','זהב לבן 18K','אקוומרינים, ספירים ויהלומים',46000,'','img/neck2.jpg',7),
        ('שרשרת חבל קלועה','necklaces','זהב צהוב 21K','',7900,'','img/neck3.jpg',9),
        ('סט אקוומרין: קולייה ועגילים','earrings','זהב לבן 18K','אקוומרינים, ספירים ויהלומים',78000,'סט','img/ear1.jpg',10),
        ('צמיד קשיח מפוסל','bracelets','זהב צהוב 21K','',9600,'חדש','img/brace1.jpg',12)
      $f$, s);
    end if;
  end loop;
end $$;

notify pgrst, 'reload schema';
