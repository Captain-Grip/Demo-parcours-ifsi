# Parcours QR codes IFSI — guide de mise en route

Tout est gratuit : GitHub Pages (le site), Supabase (la base), un navigateur (les QR codes).
Compte 45 min la première fois.

## Ce que contient le dossier

| Fichier | Rôle |
|---|---|
| `index.html` | L'appli que les élèves ouvrent en scannant un QR |
| `questions.js` | **Les thèmes, questions et mots mystères** (le seul fichier à modifier) |
| `config.js` | Les identifiants de la base Supabase |
| `affiches.html` | Génère les affiches avec leurs QR codes (impression / PDF / PNG pour Canva) |
| `codes.html` | Génère les codes personnels (pseudos) des élèves |
| `supabase.sql` | Crée la base et ses protections |

## Étape 0 — Tester sans rien installer

Ouvrir `index.html` dans un navigateur : l'appli tourne en **mode démo** (réponses gardées sur l'appareil, rien n'est envoyé). Pour jouer, saisir un code du type `LION-4821` et choisir AS ou IDE.

## Étape 1 — GitHub (héberger le site)

1. Créer un compte sur github.com.
2. Cliquer sur **New repository**. Nom : `parcours-ifsi`. Visibilité : **Public** (obligatoire pour Pages en gratuit). Cocher « Add a README ». Créer.
3. Dans le dépôt : **Add file > Upload files**. Glisser `index.html`, `questions.js`, `config.js`, `affiches.html`, `codes.html`. Cliquer **Commit changes**.
4. **Settings > Pages**. Sous « Build and deployment », choisir **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
5. Après 1 à 2 minutes, le site est en ligne à l'adresse `https://TON-PSEUDO.github.io/parcours-ifsi/`.

⚠ Le dépôt est public : n'y déposer **jamais** de noms d'élèves ni la table de correspondance. Les questions (et leurs bonnes réponses) sont lisibles dans `questions.js` : acceptable pour un quiz formatif, pas pour une évaluation notée.

## Étape 2 — Supabase (stocker les résultats)

1. Créer un compte sur supabase.com, puis **New project**.
2. Choisir une région **Europe** (Paris ou Francfort), un mot de passe de base de données (le noter), le plan **Free**.
3. Menu **SQL Editor > New query**. Coller tout le contenu de `supabase.sql`, cliquer **Run**.
4. Menu **Project Settings > API** (ou le bouton **Connect**). Copier :
   - **Project URL** (ex. `https://abcd1234.supabase.co`)
   - la clé **anon / publishable** (clé publique)
5. Sur GitHub, ouvrir `config.js`, cliquer sur le crayon, remplacer les deux valeurs, **Commit changes**.

⚠ Ne jamais utiliser la clé **service_role** : elle donne tous les droits. La clé publique peut être visible dans le code : c'est normal, car la base n'autorise que l'ajout de réponses (voir `supabase.sql`).

## Étape 3 — Les affiches

1. Ouvrir `https://TON-PSEUDO.github.io/parcours-ifsi/affiches.html`.
2. L'adresse du site est pré-remplie : une affiche par question apparaît avec son QR code.
3. **Imprimer** (une affiche par page, possible en PDF) ou **télécharger chaque QR en PNG** pour le mettre dans Canva avec une illustration.
4. Tester chaque QR avec 2 ou 3 téléphones différents avant la séance.

## Étape 4 — Les codes personnels

1. Ouvrir `codes.html`, indiquer le nombre d'élèves, **Générer**.
2. Copier la liste dans un tableur **protégé par mot de passe, hors GitHub**, et noter à côté de chaque code le nom de l'élève. Cette table de correspondance ne quitte jamais l'ordinateur du formateur.
3. Remettre à chaque élève son code (papier ou message individuel).

## Étape 5 — Récupérer les résultats

Dans Supabase : **Table Editor > reponses** puis **Export > CSV**, ou **synthese_par_eleve** pour un récapitulatif par élève et par thème (tentatives, bonnes réponses, dates). On retrouve le nom avec la table de correspondance locale (RECHERCHEV dans Excel).

Les réponses s'accumulent séance après séance : c'est l'historique par personne.

## Modifier ou ajouter des questions

Tout se passe dans `questions.js` (crayon sur GitHub, puis Commit). Le fichier contient un mode d'emploi en commentaire. Pour un nouveau thème, copier un bloc existant et lui donner un nouveau nom (ex. `aes`). Après modification, régénérer les affiches si le nombre de questions change.

## Points de vigilance

- **Mise en pause Supabase** : un projet gratuit sans activité pendant 1 semaine est mis en pause. Vérifier la veille d'une séance et, si besoin, le relancer depuis le tableau de bord (les données restent).
- **Pas de sauvegarde automatique** en offre gratuite : exporter le CSV après chaque séance.
- **RGPD** : les données sont pseudonymisées (le code seul ne permet pas d'identifier l'élève sans la table locale), mais restent des données personnelles. Informer les élèves (finalité, durée, qui consulte), prévenir le DPO de l'IFSI, supprimer les données en fin de formation (requête prévue à la fin de `supabase.sql`).
- **Wifi faible** : si l'envoi échoue, la réponse est gardée sur le téléphone et renvoyée plus tard.
- **Contenu pédagogique** : les questions fournies sont des exemples à faire valider par l'équipe pédagogique.
