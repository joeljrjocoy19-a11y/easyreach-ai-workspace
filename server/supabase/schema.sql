-- EasyReach AI Workstation: per-user cloud record storage
-- Run this in the Supabase SQL Editor for your own project.
create table if not exists public.workspace_records (
  user_id uuid not null references auth.users(id) on delete cascade,
  record_type text not null check (record_type in (
    'clients','projects','employee_tasks','master_prompts','qa_reviews','documents'
  )),
  record_id text not null check (char_length(record_id) between 1 and 100),
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now(),
  primary key (user_id, record_type, record_id)
);

create index if not exists workspace_records_user_type_updated_idx
  on public.workspace_records (user_id, record_type, updated_at desc);

alter table public.workspace_records enable row level security;

drop policy if exists "Users can read their own workspace records" on public.workspace_records;
create policy "Users can read their own workspace records"
  on public.workspace_records for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own workspace records" on public.workspace_records;
create policy "Users can insert their own workspace records"
  on public.workspace_records for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own workspace records" on public.workspace_records;
create policy "Users can update their own workspace records"
  on public.workspace_records for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own workspace records" on public.workspace_records;
create policy "Users can delete their own workspace records"
  on public.workspace_records for delete to authenticated
  using (auth.uid() = user_id);

create or replace function public.set_workspace_record_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists workspace_records_updated_at on public.workspace_records;
create trigger workspace_records_updated_at
  before update on public.workspace_records
  for each row execute function public.set_workspace_record_updated_at();

-- Do not create public/anon policies. Keep the Supabase service-role key private;
-- this application uses the signed-in user's access token and anon key with RLS.
