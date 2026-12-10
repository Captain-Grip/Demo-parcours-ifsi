-- ============================================================
--  Base de données du parcours IFSI  (à coller dans Supabase :
--  menu "SQL Editor" > New query > Run)
-- ============================================================

-- 1) Table des réponses. Aucun nom : uniquement le code personnel (pseudo).
create table public.reponses (
  id          uuid primary key default gen_random_uuid(),
  pseudo      text    not null check (pseudo ~ '^[A-Za-z]{2,10}-[0-9]{3,5}$'),
  statut      text    not null check (statut in ('AS', 'IDE')),
  theme       text    not null check (char_length(theme) <= 40),
  question_id int     not null check (question_id between 1 and 200),
  choix       int     not null check (choix between 0 and 9),
  correct     boolean not null,
  created_at  timestamptz not null default now()
);

-- 2) Sécurité : les élèves (clé publique) peuvent UNIQUEMENT ajouter
--    des lignes. Ils ne peuvent ni lire, ni modifier, ni supprimer.
alter table public.reponses enable row level security;

revoke all on public.reponses from anon, authenticated;
grant insert on public.reponses to anon;

create policy "les eleves peuvent seulement ajouter"
  on public.reponses
  for insert
  to anon
  with check (true);

-- 3) Vue de synthèse pour le formateur (visible dans le tableau de bord
--    Supabase uniquement, pas depuis l'extérieur).
create view public.synthese_par_eleve
with (security_invoker = true) as
select
  pseudo,
  statut,
  theme,
  count(*)                             as tentatives,
  count(*) filter (where correct)      as bonnes_reponses,
  count(distinct question_id) filter (where correct) as questions_reussies,
  min(created_at)::date                as premiere_activite,
  max(created_at)::date                as derniere_activite
from public.reponses
group by pseudo, statut, theme;

revoke all on public.synthese_par_eleve from anon, authenticated;

-- 4) Fin d'année : supprimer toutes les données (à lancer à la main)
-- delete from public.reponses;
