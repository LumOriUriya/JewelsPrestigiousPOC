-- Site settings (logo, business name, contact) edited in admin.html → "הגדרות אתר · לוגו".
-- One row (id = 1) per site schema. Public read; only LumOriUriya@gmail.com can write (RLS).
-- Run once in the Supabase SQL editor. Safe to re-run.

do $$
declare s text;
begin
  foreach s in array array['smadar', 'hanut_zahav'] loop
    execute format($f$
      create table if not exists %I.settings (
        id          smallint primary key default 1 check (id = 1),
        data        jsonb not null default '{}'::jsonb,
        updated_at  timestamptz not null default now()
      )$f$, s);
    execute format('alter table %I.settings enable row level security', s);
    execute format('drop policy if exists "public read" on %I.settings', s);
    execute format('create policy "public read" on %I.settings for select to anon, authenticated using (true)', s);
    execute format('drop policy if exists "lumou admin write" on %I.settings', s);
    execute format($f$create policy "lumou admin write" on %I.settings for all to authenticated
      using (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com')
      with check (lower(auth.jwt() ->> 'email') = 'lumoriuriya@gmail.com')$f$, s);
    execute format('grant select on %I.settings to anon', s);
    execute format('grant select, insert, update on %I.settings to authenticated', s);
  end loop;
end $$;

notify pgrst, 'reload schema';
