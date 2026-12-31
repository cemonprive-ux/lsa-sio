# Règles du dépôt lsa-sio

## Notification de mise à jour (obligatoire)

Le site installé sur l'écran d'accueil affiche l'écran « Nouvelle version disponible » quand `version.json` change
(logique dans `assets/app-nav.js`, comparaison avec la version mémorisée sur l'appareil).

À CHAQUE publication sur `main` qui modifie le site (pages HTML, `assets/`, `manifest.webmanifest`, icônes), Claude doit,
dans le même commit ou dans un commit juste après :

1. Mettre à jour `version.json` :
   - `version` : `AAAA-MM-JJ.N` (date du jour, Europe/Paris ; N = 1 puis +1 pour chaque publication du même jour).
     Toujours une valeur différente de la précédente, sinon la bannière ne s'affiche pas.
   - `note` : une phrase courte en français décrivant ce qui change pour les utilisateurs (pas de HTML).
2. Ne pas toucher à `version.json` pour un changement sans effet visible (README, CLAUDE.md, dossier `sio-server/`).

Ne jamais pousser une modification du site sans avoir changé `version`.

## Écran de mise à jour obligatoire (règle de l'auteur)

L'écran « Nouvelle version disponible » (`assets/app-nav.js`) occupe tout l'écran du téléphone et bloque l'accès au site
tant que l'élève n'a pas touché « Mettre à jour ». Ne jamais réintroduire de bouton « Plus tard », de croix de fermeture
ni de bandeau réduit : c'est un choix volontaire pour forcer la mise à jour.

## Tests en ligne : surveillance renforcée (règle de l'auteur, 17/12/2026)

Tout test ou évaluation en ligne proposé aux élèves depuis cette application (carte de la rubrique Tests qui ouvre un
serveur de test Cloudflare, ou évaluation intégrée à une page du site) applique la surveillance renforcée, sans la redemander :

- module unique `surveillance.js` (référence : projet claude.ai « Web-app BTS SIO », `sio-server/src/surveillance.js`
  et `SURVEILLANCE.md` ; aussi dans les compétences « test-anglais-en-ligne-sio » et « test-co-en-ligne »,
  dossier `references/`), inclus avant le script de la page élève ;
- plein écran demandé au clic « Commencer le test » ;
- quatre incidents enregistrés (heure, durée, nature) et envoyés aussitôt à l'enseignant : page quittée, perte de focus
  (autre fenêtre ou application touchée), fenêtre réduite (écran partagé, fenêtre flottante), sortie du plein écran ;
- question masquée par l'écran « Test en pause » pendant l'incident ;
- à chaque incident, message **en rouge** : « … ce problème vient d'être signalé à votre enseignant », puis bandeau rouge
  permanent « Incident signalé à l'enseignant : <nature> · N incidents au total » ;
- écran maintenu allumé, filigrane au nom de l'élève ; console enseignant : natures, durées, incident en cours, alerte
  au-delà de 2 incidents ;
- console enseignant : alerte sonore à chaque nouvel incident (module `alerte-console.js`, même référence : trois bips,
  bandeau rouge « Nouvel incident : NOM (nature) », 🔔 dans le titre de l'onglet, bouton « Alerte sonore »,
  actualisation toutes les 5 s pendant le test) ; pas de sirène sur le téléphone de l'élève ;
- rappeler à l'enseignant l'essai réel avant un test noté (Android dont Samsung, iPhone, ordinateur).

Modifier ce fichier ne change pas le site : ne pas toucher à `version.json` pour cela.

## Écran d'accès (identification des étudiants, 23/12/2026)

Toutes les pages (sauf `coach-grammaire.html` et la redirection `oraux-bts-sio.html`) chargent `assets/auth-gate.js`
avant `assets/app-nav.js`. Le script interroge le Worker Cloudflare `lsa-sio-acces`
(https://lsa-sio-acces.cemonprive.workers.dev, base D1 `lsa-sio-acces`, classe « BTS SIO »), sur le modèle de la web app DSCG.
Console enseignant « SIO-Prof » : https://lsa-sio-acces.cemonprive.workers.dev/prof (ajout, import, suppression,
réinitialisation des codes, journaux). Sources du Worker : dossier `worker-acces/` (ne change pas le site : pas de
`version.json` pour une modification limitée à ce dossier). Secrets `ADMIN_PASSWORD` et `HASH_SECRET` : uniquement dans
Cloudflare, jamais dans le dépôt. Toute nouvelle page HTML du site doit inclure
`<script src="assets/auth-gate.js?v=3"></script>` juste avant le script `app-nav.js`.

## Temps par rubrique (31/12/2026)

`auth-gate.js` envoie à `/api/session` la rubrique de chaque page (`rubrique`) : « Accueil » pour `index.html`, sinon la
catégorie (`ct`) de la ressource cliquée dans `ALL` de l'accueil, mémorisée dans `sessionStorage` (clé `lsa-rub`).
La base D1 a une colonne `consultations.rubrique` ; la console (onglet Journaux) affiche le temps par élève et par
rubrique et l'export Excel a une feuille « Temps par rubrique ».
