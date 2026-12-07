// middlewares/authentification.js
// Rôle : vérifier le jeton JWT envoyé dans l'en-tête Authorization
// Responsable : Adam
//
// À faire :
//  - lire 'Authorization: Bearer <jeton>'
//  - vérifier le jeton avec jsonwebtoken et process.env.JWT_SECRET
//  - mettre l'utilisateur connecté dans req.utilisateur puis appeler next()
//  - répondre 401 si le jeton est absent, invalide ou expiré
//
// (fichier vide pour le moment : le code sera écrit ici)
