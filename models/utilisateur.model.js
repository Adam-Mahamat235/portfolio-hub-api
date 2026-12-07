// models/utilisateur.model.js
// Rôle : schéma Mongoose d'un compte (étudiant ou recruteur) avec son profil
// Responsable : Adam
//
// À faire :
//  - champs communs : email (unique, minuscules), motDePasse (chiffré), role ('etudiant' | 'recruteur'), prenom, nom
//  - champs recruteur : entreprise
//  - champs profil étudiant : titre, bio, ville, competences [String], langues, niveauExperience, lienGithub, lienLinkedin, photo
//  - parcours (ajout n°1) : experiences [], formations [], certificats [] (sous-documents)
//  - timestamps: true, et retirer motDePasse quand on renvoie un utilisateur en JSON
//
// (fichier vide pour le moment : le code sera écrit ici)
