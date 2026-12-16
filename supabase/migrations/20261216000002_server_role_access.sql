-- Phase 6: give the website's server (role service_role, used by the secret key) explicit access.
-- This project does not grant new tables to service_role automatically, so without these grants
-- the server is refused like any visitor. The public roles (anon, authenticated) stay refused.

grant select, insert, update, delete on table public.estimate_requests, public.estimate_request_photos,
  public.estimate_deliveries, public.intake_attempts to service_role;
grant usage on sequence public.intake_attempts_id_seq to service_role;
