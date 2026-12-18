-- Testkonten für alle. Passwort überall: schoolmanager
-- Lehrer: lehrer1@schoolmanager.test, lehrer2@schoolmanager.test
-- Schüler: schueler1@schoolmanager.test bis schueler8@schoolmanager.test
-- Die UUIDs sind fest, damit die Seeds der anderen Module darauf verweisen können.
-- Darf mehrfach laufen (npm run seed auf der VM), bestehende Konten bleiben unverändert.

create temporary table seed_people (id uuid, email text, full_name text, role text);

insert into seed_people (id, email, full_name, role)
values
    ('11111111-0000-4000-8000-000000000001', 'lehrer1@schoolmanager.test', 'Maria Huber', 'teacher'),
    ('11111111-0000-4000-8000-000000000002', 'lehrer2@schoolmanager.test', 'Thomas Gruber', 'teacher'),
    ('22222222-0000-4000-8000-000000000001', 'schueler1@schoolmanager.test', 'Anna Berger', 'student'),
    ('22222222-0000-4000-8000-000000000002', 'schueler2@schoolmanager.test', 'Lukas Wagner', 'student'),
    ('22222222-0000-4000-8000-000000000003', 'schueler3@schoolmanager.test', 'Sophie Pichler', 'student'),
    ('22222222-0000-4000-8000-000000000004', 'schueler4@schoolmanager.test', 'David Steiner', 'student'),
    ('22222222-0000-4000-8000-000000000005', 'schueler5@schoolmanager.test', 'Lena Moser', 'student'),
    ('22222222-0000-4000-8000-000000000006', 'schueler6@schoolmanager.test', 'Jonas Hofer', 'student'),
    ('22222222-0000-4000-8000-000000000007', 'schueler7@schoolmanager.test', 'Hannah Leitner', 'student'),
    ('22222222-0000-4000-8000-000000000008', 'schueler8@schoolmanager.test', 'Elias Fuchs', 'student');

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
  confirmation_token, recovery_token, email_change_token_new, email_change
)
select
  '00000000-0000-0000-0000-000000000000', id, 'authenticated', 'authenticated', email,
  extensions.crypt('schoolmanager', extensions.gen_salt('bf')), now(),
  '{"provider": "email", "providers": ["email"]}', jsonb_build_object('full_name', full_name),
  now(), now(), '', '', '', ''
from seed_people
on conflict (id) do nothing;

insert into auth.identities (
  id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at
)
select
  id, id, id::text, 'email',
  jsonb_build_object('sub', id::text, 'email', email, 'email_verified', true),
  now(), now(), now()
from seed_people
on conflict do nothing;

-- Das Profil legt der Trigger on_auth_user_created an, hier nur noch die Rolle setzen.
update public.profiles p
set role = s.role
from seed_people s
where p.id = s.id and p.role is null;

drop table seed_people;
