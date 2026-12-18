-- Noten: Prüfungsnoten pro Themenpool und eine Mitarbeitsnote pro Schüler und Fach.

create table public.grades (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles (id) on delete cascade,
  subject_id uuid not null references public.subjects (id) on delete cascade,
  pool_id uuid references public.topic_pools (id) on delete cascade,
  kind text not null check (kind in ('exam', 'participation')),
  value smallint not null check (value between 1 and 5),
  comment text,
  graded_by uuid not null references public.profiles (id),
  graded_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Prüfungsnoten gehören immer zu einem Pool, die Mitarbeitsnote nie.
  constraint grades_pool_matches_kind check (
    (kind = 'exam' and pool_id is not null) or (kind = 'participation' and pool_id is null)
  ),
  -- Eine Prüfungsnote pro Schüler und Pool, eine Mitarbeitsnote (pool_id null) pro Schüler und Fach.
  constraint grades_one_per_student unique nulls not distinct (student_id, subject_id, pool_id)
);

create index grades_subject_id_idx on public.grades (subject_id);
create index grades_pool_id_idx on public.grades (pool_id);

create trigger grades_set_updated_at
  before update on public.grades
  for each row execute function public.set_updated_at();

-- RLS: der Lehrer des Fachs darf alles, Schüler lesen nur ihre eigenen Noten.
alter table public.grades enable row level security;

revoke all on public.grades from anon;
grant select, insert, update, delete on public.grades to authenticated;

create policy "students read their own grades"
  on public.grades for select
  to authenticated
  using ((select auth.uid()) = student_id);

create policy "teachers manage grades of their subjects"
  on public.grades for all
  to authenticated
  using (
    exists (
      select 1 from public.subjects
      where subjects.id = grades.subject_id and subjects.teacher_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.subjects
      where subjects.id = grades.subject_id and subjects.teacher_id = (select auth.uid())
    )
  );
