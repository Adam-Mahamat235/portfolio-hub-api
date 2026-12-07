# Guide Git pour travailler à deux

Ce guide explique, pas à pas, comment travailler sur ce projet avec GitHub.
Pas besoin d'avoir déjà utilisé GitHub en équipe.

---

## Étape 1 — Avoir un compte GitHub (une seule fois)

1. Aller sur **https://github.com/signup** et créer un compte (si ce n'est pas déjà fait).
2. Envoyer à Adam votre **nom d'utilisateur GitHub** (celui de l'adresse `github.com/votre-nom`).

## Étape 2 — Accepter l'invitation (une seule fois)

1. Adam vous ajoute comme **collaborateur** du dépôt.
2. Vous recevez un **email de GitHub** : cliquer sur **View invitation** puis **Accept invitation**.
   (L'invitation est aussi visible sur https://github.com/notifications.)

Sans cette étape, vous pouvez lire le code mais **pas envoyer** votre travail.

## Étape 3 — Installer et régler Git (une seule fois)

1. Installer Git : **https://git-scm.com/download/win** (garder les choix par défaut).
2. Ouvrir **VS Code**, puis le terminal (**Terminal › Nouveau terminal**) et taper :

```bash
git config --global user.name "Pape Maguette DIOP"
git config --global user.email "votre-email-github@exemple.com"
```

## Étape 4 — Récupérer le projet sur son PC (une seule fois)

Dans le terminal de VS Code :

```bash
cd Desktop
git clone https://github.com/Adam-Mahamat235/portfolio-hub-api.git
cd portfolio-hub-api
npm install
```

Puis, dans VS Code : **Fichier › Ouvrir le dossier** › `Desktop\portfolio-hub-api`.

La première fois que vous enverrez votre travail, une fenêtre GitHub s'ouvrira :
cliquer sur **Sign in with your browser** et se connecter.

## Étape 5 — Créer son fichier `.env` (une seule fois)

À la racine du projet, créer un fichier nommé `.env` (le contenu est dans le `README.md`, partie Installation).
Ce fichier reste **sur votre PC** : il n'est jamais envoyé sur GitHub.

---

## Les branches : une pour chacun

Le dépôt a 3 branches :

| Branche | Pour qui | Rôle |
|---|---|---|
| `main` | les deux | la version propre et complète du projet (celle qu'on rendra) |
| `adam` | Adam | le travail d'Adam |
| `pape-maguette` | Pape Maguette | le travail de Pape Maguette |

**On ne travaille jamais directement sur `main`.** Chacun travaille sur sa branche,
puis on regroupe le travail dans `main` avec une *Pull Request* (voir plus bas).

### Se placer sur sa branche (une seule fois, après le `git clone`)

```bash
git switch pape-maguette      # Adam : git switch adam
```

En bas à gauche de VS Code, le nom de la branche s'affiche : vérifier que c'est bien la vôtre.

---

## Chaque jour : les commandes à retenir

**Avant de commencer** — vérifier sa branche et récupérer ce qui a été ajouté dans `main` :

```bash
git switch pape-maguette      # Adam : git switch adam
git pull origin main
```

**Après avoir travaillé** — envoyer son travail sur SA branche :

```bash
git add .
git commit -m "Explique ce que tu as fait, ex : modèle favori terminé"
git push origin pape-maguette # Adam : git push origin adam
```

## Regrouper le travail dans `main` (Pull Request)

Quand une partie est terminée et qu'elle fonctionne :

1. Aller sur https://github.com/Adam-Mahamat235/portfolio-hub-api
2. Cliquer sur **Pull requests › New pull request**.
3. Choisir **base : `main`** ← **compare : votre branche**, puis **Create pull request**.
4. L'autre regarde les changements, puis clique sur **Merge pull request › Confirm merge**.
5. Ensuite, chacun récupère `main` dans sa branche : `git pull origin main`.

---

## Règles pour éviter les problèmes

1. **Toujours vérifier qu'on est sur SA branche** (en bas à gauche de VS Code).
2. **Toujours faire `git pull origin main` avant de commencer.**
3. **Chacun travaille sur SES fichiers** (voir le tableau « Répartition des tâches » du `README.md`
   et la ligne « Responsable » en haut de chaque fichier).
   Si vous devez modifier un fichier de l'autre, prévenez-le d'abord.
4. **Envoyer souvent** (`add`, `commit`, `push`) : par exemple à la fin de chaque fichier terminé.
5. **Ne jamais envoyer le fichier `.env`** (il est déjà bloqué par `.gitignore`).

## Si `git push` est refusé

Message du type *rejected* ou *fetch first* : il y a sur GitHub du travail que vous n'avez pas encore. Taper :

```bash
git pull origin pape-maguette # Adam : git pull origin adam
git push origin pape-maguette # Adam : git push origin adam
```

Si `git pull` affiche **CONFLICT** : vous avez tous les deux modifié les mêmes lignes.
Ouvrir le fichier indiqué dans VS Code, choisir la bonne version
(**Accept Current Change** ou **Accept Incoming Change**), enregistrer, puis :

```bash
git add .
git commit -m "Conflit réglé"
git push origin pape-maguette # Adam : git push origin adam
```

En cas de doute : ne rien forcer, et demander à l'autre avant de continuer.
