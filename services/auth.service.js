// services/auth.service.js
// Rôle : logique métier : inscription, connexion et compte connecté
// Responsable : Adam
//
// À faire :
//  - une fonction async par opération, qui utilise les modèles Mongoose
//  - lancer erreur(code, message) quand quelque chose ne va pas (404, 403, 409...)
//  - POST /api/auth/inscription : créer un compte (mot de passe chiffré avec bcrypt) -> 201, email déjà pris -> 409
//  - POST /api/auth/connexion : vérifier email + mot de passe, renvoyer le jeton JWT -> 200, sinon 401
//  - GET /api/auth/moi : renvoyer l'utilisateur connecté -> 200
//
// (fichier vide pour le moment : le code sera écrit ici)
