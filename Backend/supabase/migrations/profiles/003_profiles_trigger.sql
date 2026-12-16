
-- . Prevent users from changing their own role
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
as $$
begin
  if auth.uid() = old.id and new.role is distinct from old.role then
    raise exception 'You cannot change your own role';
  end if;

  return new;
end;
$$;

create trigger protect_profile_role_trigger
before update on public.profiles
for each row
execute function public.protect_profile_role();

-- . Automatically create profile after signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    new.raw_user_meta_data ->> 'full_name'
  );

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();
