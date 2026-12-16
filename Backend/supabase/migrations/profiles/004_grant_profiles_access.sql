-- Expose profiles to the Data API for the authenticated role.
-- RLS policies (002_profiles_rls.sql) still restrict which rows are visible:
-- users can only read/update their own profile. Grants only make the table
-- reachable; they do not bypass RLS.
grant select, update on public.profiles to authenticated;
