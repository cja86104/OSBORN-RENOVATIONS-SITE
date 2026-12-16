-- Phase 6: estimate requests from the public website.
-- Spec: docs/superpowers/specs/2026-12-16-phase-06-estimate-requests-design.md
--
-- Only the website's server functions touch this data, with the secret key (role service_role).
-- Visitors' browsers never talk to Supabase: Row Level Security is on for every table with no
-- policies, and the public roles (anon, authenticated) hold no privileges, so the publishable
-- key reaches nothing. Requests and their photos are deleted 2 years after they arrive.

-- The request itself. `operation_id` comes from the visitor's browser, one per filled-in form,
-- so a double tap or a retry after a timeout saves the request once.
create table public.estimate_requests (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique check (reference ~ '^OR-[2-9A-HJKMNP-Z]{6}$'),
  operation_id uuid not null unique,
  created_at timestamptz not null default now(),
  delete_after timestamptz not null default (now() + interval '2 years'),
  source_path text not null check (char_length(source_path) between 1 and 200),
  name text not null check (char_length(name) between 1 and 100),
  phone text check (phone ~ '^\+?[0-9]{10,15}$'),
  email text check (char_length(email) between 3 and 254),
  location text not null check (char_length(location) between 3 and 200),
  service text not null check (char_length(service) between 1 and 60),
  description text not null check (char_length(description) between 10 and 4000),
  timeline text check (timeline in ('asap', 'within-3-months', '3-to-6-months', 'planning')),
  budget text check (budget in ('under-10k', '10k-25k', '25k-50k', '50k-100k', 'over-100k', 'not-sure')),
  privacy_notice_version text not null check (char_length(privacy_notice_version) between 1 and 20),
  downtown_harrisburg boolean not null,
  check (phone is not null or email is not null)
);

-- Photos the visitor attached (at most 4), stored in the private bucket `estimate-photos`.
create table public.estimate_request_photos (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.estimate_requests (id) on delete cascade,
  storage_path text not null unique check (char_length(storage_path) between 1 and 200),
  bytes integer not null check (bytes between 1 and 3145728),
  position smallint not null check (position between 1 and 4),
  unique (request_id, position)
);

-- Where each request has to go and how far it got: email to John now, the Contractor OS app in Phase 7.
create table public.estimate_deliveries (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.estimate_requests (id) on delete cascade,
  destination text not null check (destination in ('email')),
  state text not null default 'pending' check (state in ('pending', 'sent', 'failed')),
  attempts integer not null default 0 check (attempts >= 0),
  next_attempt_at timestamptz not null default now(),
  last_attempt_at timestamptz,
  last_error_category text check (last_error_category in ('timeout', 'rejected', 'server')),
  provider_message_id text,
  alerted_at timestamptz,
  unique (request_id, destination)
);

create index estimate_deliveries_due on public.estimate_deliveries (next_attempt_at) where state <> 'sent';

-- One row per attempt to send a request, for rate limits. `ip_hash` is a keyed hash, never the
-- address itself; rows older than a day are deleted by the daily clean-up.
create table public.intake_attempts (
  id bigint generated always as identity primary key,
  ip_hash text not null check (char_length(ip_hash) between 1 and 128),
  at timestamptz not null default now()
);

create index intake_attempts_by_hash on public.intake_attempts (ip_hash, at);
create index estimate_requests_expiry on public.estimate_requests (delete_after);

alter table public.estimate_requests enable row level security;
alter table public.estimate_request_photos enable row level security;
alter table public.estimate_deliveries enable row level security;
alter table public.intake_attempts enable row level security;

revoke all on table public.estimate_requests, public.estimate_request_photos, public.estimate_deliveries,
  public.intake_attempts from anon, authenticated;
revoke all on sequence public.intake_attempts_id_seq from anon, authenticated;

-- Saves a request, its photos and its pending email delivery together, or none of them.
-- On an `operation_id` already saved, saves nothing and returns that request's reference with
-- `created = false`. A repeated `reference` (rare) raises unique_violation; the server then
-- makes a new reference and calls again with the same `operation_id`.
create function public.accept_estimate_request(request jsonb, photos jsonb)
returns table (reference text, created boolean)
language plpgsql
security invoker
set search_path = ''
as $$
#variable_conflict use_column
declare
  wanted uuid := (request ->> 'operation_id')::uuid;
  new_id uuid;
begin
  insert into public.estimate_requests (
    reference, operation_id, source_path, name, phone, email, location, service, description,
    timeline, budget, privacy_notice_version, downtown_harrisburg
  )
  values (
    request ->> 'reference', wanted, request ->> 'source_path', request ->> 'name', request ->> 'phone',
    request ->> 'email', request ->> 'location', request ->> 'service', request ->> 'description',
    request ->> 'timeline', request ->> 'budget', request ->> 'privacy_notice_version',
    (request ->> 'downtown_harrisburg')::boolean
  )
  on conflict (operation_id) do nothing
  returning id into new_id;

  if new_id is null then
    return query
      select saved.reference, false
      from public.estimate_requests as saved
      where saved.operation_id = wanted;
    return;
  end if;

  insert into public.estimate_request_photos (request_id, storage_path, bytes, position)
  select new_id, photo ->> 'path', (photo ->> 'bytes')::integer, (photo ->> 'position')::smallint
  from jsonb_array_elements(photos) as photo;

  insert into public.estimate_deliveries (request_id, destination) values (new_id, 'email');

  return query select request ->> 'reference', true;
end;
$$;

revoke all on function public.accept_estimate_request(jsonb, jsonb) from public, anon, authenticated;
grant execute on function public.accept_estimate_request(jsonb, jsonb) to service_role;

-- Private photo storage: JPEG only, at most 3 MB each. No storage policies, so only the secret key
-- reaches it; visitors upload through one-time signed links the server issues.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('estimate-photos', 'estimate-photos', false, 3145728, array['image/jpeg']);
