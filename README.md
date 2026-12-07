# Portfolio Hub — API (Projet Node JS)

ESMT — M1 ISI Soir — Projet Node JS (sujet du 21 novembre 2026).
Binôme : **Adam MAHAMAT IBRAHIM** et **Pape Maguette DIOP**.

API REST de la plateforme Portfolio Hub, réalisée avec **Express JS** et **MongoDB (Mongoose)**.
Elle gère les comptes (étudiant / recruteur), les projets, les portfolios, les statistiques de consultation,
les favoris et les messages de recrutement. Les tests se font avec **Postman**.

À rendre au plus tard le **12 décembre 2026 à 23h59**.

## Organisation du code

Chaque fonctionnalité suit le même chemin, comme dans le cours :
**route → middlewares (jeton, rôle, validation) → controller → service → model**.

```
portfolio-hub-api/
├── app.js                  point d'entrée du serveur
├── seed.js                 données de démonstration
├── package.json
├── .env                    à créer soi-même (jamais sur GitHub)
├── config/
│   └── connectdb.js        connexion MongoDB
├── models/                 schémas Mongoose
│   ├── utilisateur.model.js
│   ├── projet.model.js
│   ├── vue.model.js
│   ├── favori.model.js
│   └── message.model.js
├── services/               logique métier (une fonction par opération)
├── controllers/            requête -> service -> réponse
├── routes/                 déclaration des routes Express
│   (auth, profil, parcours, projet, etudiant, vue, favori, message)
├── middlewares/
│   ├── authentification.js vérification du jeton JWT (401)
│   ├── roles.js            vérification du rôle (403)
│   ├── validation.js       champs obligatoires (400)
│   └── erreurs.js          404 et gestion centrale des erreurs
├── utils/
│   ├── erreur.js           créer une erreur avec un code HTTP
│   └── jeton.js            créer le jeton JWT
├── postman/                collection Postman pour les tests
└── docs/                   captures, rapport et vidéo
```

## Répartition des tâches

| Adam MAHAMAT IBRAHIM | Pape Maguette DIOP |
|---|---|
| `app.js`, `config/connectdb.js` | `seed.js` (données de démo) |
| Modèles `utilisateur`, `projet`, `vue` | Modèles `favori`, `message` |
| Authentification : inscription, connexion, JWT, bcrypt | Recherche et consultation des profils (`etudiant`) |
| Middlewares `authentification` et `roles` | Middlewares `validation` et `erreurs`, `utils/erreur.js` |
| Profil, photo et Mon parcours (ajout n°1) | Favoris |
| Projets de l'étudiant (CRUD) | Messages de recrutement (ajout n°2) |
| Statistiques du tableau de bord | Collection Postman |
| **Ensemble** : tests, vidéo (5 min) et rapport PDF (30 pages max) | |

## Routes prévues

| Méthode | Adresse | Accès | Ce qu'elle fait | Responsable |
|---|---|---|---|---|
| `POST` | `/api/auth/inscription` | public | créer un compte (mot de passe chiffré avec bcrypt) -> 201, email déjà pris -> 409 | Adam |
| `POST` | `/api/auth/connexion` | public | vérifier email + mot de passe, renvoyer le jeton JWT -> 200, sinon 401 | Adam |
| `GET` | `/api/auth/moi` | connecté | renvoyer l'utilisateur connecté -> 200 | Adam |
| `GET` | `/api/profil` | étudiant | voir son profil complet | Adam |
| `PUT` | `/api/profil` | étudiant | modifier titre, bio, ville, compétences, langues, niveau, liens | Adam |
| `PUT` | `/api/profil/photo` | étudiant | enregistrer la photo de profil (texte base64) | Adam |
| `PUT` | `/api/profil/mot-de-passe` | étudiant / recruteur | changer son mot de passe | Adam |
| `GET` | `/api/parcours` | étudiant | voir son parcours | Adam |
| `POST` | `/api/parcours/:section` | étudiant | ajouter un élément (section = experiences | formations | certificats) -> 201 | Adam |
| `PUT` | `/api/parcours/:section/:id` | étudiant | modifier un élément | Adam |
| `DELETE` | `/api/parcours/:section/:id` | étudiant | supprimer un élément -> 204 | Adam |
| `POST` | `/api/projets` | étudiant | créer un projet -> 201, champ manquant -> 400 | Adam |
| `GET` | `/api/projets` | étudiant | lister SES projets | Adam |
| `GET` | `/api/projets/:id` | étudiant | détail d'un de SES projets, sinon 404 / 403 | Adam |
| `PUT` | `/api/projets/:id` | étudiant | modifier un de SES projets | Adam |
| `DELETE` | `/api/projets/:id` | étudiant | supprimer un de SES projets (+ ses vues et favoris) -> 204 | Adam |
| `GET` | `/api/etudiants?q=&competence=&niveau=&ville=` | recruteur | rechercher et filtrer les profils | Pape Maguette |
| `GET` | `/api/etudiants/:id` | recruteur | voir le portfolio d'un étudiant (enregistre une vue) | Pape Maguette |
| `GET` | `/api/etudiants/:id/projets` | recruteur | voir les projets d'un étudiant | Pape Maguette |
| `GET` | `/api/etudiants/:id/projets/:projetId` | recruteur | voir le détail d'un projet (enregistre une vue) | Pape Maguette |
| `GET` | `/api/statistiques` | étudiant | nombre de recruteurs, vues du profil, vues par projet, favoris, dernières consultations | Adam |
| `GET` | `/api/favoris` | recruteur | lister ses favoris (profils et projets) | Pape Maguette |
| `POST` | `/api/favoris` | recruteur | ajouter un favori { type, cible } -> 201, déjà présent -> 409 | Pape Maguette |
| `DELETE` | `/api/favoris/:id` | recruteur | retirer un favori -> 204 | Pape Maguette |
| `POST` | `/api/messages` | recruteur | envoyer un message à un étudiant -> 201 | Pape Maguette |
| `GET` | `/api/messages` | étudiant / recruteur | voir ses messages (reçus ou envoyés) | Pape Maguette |
| `PUT` | `/api/messages/:id/reponse` | étudiant | accepter ou refuser avec une phrase | Pape Maguette |

## Installation

```bash
git clone <lien du dépôt>
cd portfolio-hub-api
npm install
```

1. Créer à la racine un fichier `.env` avec ce contenu (mettre votre lien MongoDB Atlas) :

   ```
   MONGODB_URI=mongodb+srv://UTILISATEUR:MOT_DE_PASSE@cluster0.xxxxx.mongodb.net/portfolio-hub-api?retryWrites=true&w=majority
   JWT_SECRET=une_longue_phrase_secrete_au_hasard
   JWT_DUREE=8h
   PORT=5000
   ```
2. Remplir la base : `npm run seed`
3. Lancer le serveur : `npm run dev` (adresse : `http://localhost:5000/api`)

## Travailler à deux avec Git

Première fois sur GitHub en équipe ? Lire **[GUIDE-GIT.md](GUIDE-GIT.md)** (pas à pas).

Une branche par personne : `adam` et `pape-maguette`. On ne travaille pas directement sur `main` :
le travail terminé y est regroupé par une *Pull Request* sur GitHub.

```bash
git switch adam               # ou : git switch pape-maguette
git pull origin main          # récupérer ce qui a été regroupé dans main
git add .
git commit -m "message clair"
git push origin adam          # ou : git push origin pape-maguette
```

Ne jamais envoyer le fichier `.env` sur GitHub (il est déjà dans `.gitignore`).
