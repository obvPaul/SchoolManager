-- Testdaten für die lokale Datenbank. Läuft nach den Migrationen bei `supabase db reset`.
-- Jede Person ergänzt hier die Testdaten für ihre eigenen Tabellen, in einem eigenen Abschnitt.

-- Noten (Person 6): Mitarbeitsnote für jeden eingeschriebenen Schüler und eine Prüfungsnote
-- je Pool seines Fachs. Baut auf den Testdaten von subjects, enrollments und topic_pools auf.
insert into public.grades (student_id, subject_id, pool_id, kind, value, comment, graded_by)
select
  enrollments.student_id,
  enrollments.subject_id,
  null,
  'participation',
  (1 + abs(hashtext(enrollments.student_id::text || enrollments.subject_id::text)) % 4)::smallint,
  'Arbeitet im Unterricht gut mit',
  subjects.teacher_id
from public.enrollments
join public.subjects on subjects.id = enrollments.subject_id;

insert into public.grades (student_id, subject_id, pool_id, kind, value, graded_by)
select
  enrollments.student_id,
  enrollments.subject_id,
  topic_pools.id,
  'exam',
  (1 + abs(hashtext(enrollments.student_id::text || topic_pools.id::text)) % 5)::smallint,
  subjects.teacher_id
from public.enrollments
join public.subjects on subjects.id = enrollments.subject_id
join public.topic_pools on topic_pools.subject_id = enrollments.subject_id;
