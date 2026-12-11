// services/profil.service.js
// Rôle : logique métier : profil et portfolio de l'étudiant connecté (+ photo, ajout n°1)
// Responsable : Adam

const bcrypt = require('bcryptjs')
const Utilisateur = require('../models/utilisateur.model')

// Créer une erreur avec un code HTTP
// (sera remplacé par utils/erreur.js de Pape Maguette quand il sera prêt)
const erreur = (statut, message) => {
  const e = new Error(message)
  e.statut = statut
  return e
}

// Champs du profil que l'étudiant peut modifier
// (pas l'email, le rôle ni le mot de passe : ils ont leurs propres règles)
const CHAMPS_PROFIL = ['prenom', 'nom', 'titre', 'bio', 'ville', 'competences', 'langues', 'niveauExperience', 'lienGithub', 'lienLinkedin']

const trouverUtilisateur = async (id) => {
  const utilisateur = await Utilisateur.findById(id)
  if (!utilisateur) {
    throw erreur(404, 'Utilisateur introuvable')
  }
  return utilisateur
}

// GET /api/profil
const voir = async (id) => {
  return await trouverUtilisateur(id)
}

// PUT /api/profil
const modifier = async (id, donnees) => {
  const utilisateur = await trouverUtilisateur(id)

  CHAMPS_PROFIL.forEach((champ) => {
    if (donnees[champ] !== undefined) utilisateur[champ] = donnees[champ]
  })
  // Accepter aussi "React, Node.js" (texte) en plus d'un tableau
  if (typeof donnees.competences === 'string') {
    utilisateur.competences = donnees.competences.split(',').map((c) => c.trim()).filter(Boolean)
  }

  return await utilisateur.save() // save() relance les validations du modèle
}

// PUT /api/profil/photo
const changerPhoto = async (id, fichier) => {
  if (!fichier) {
    throw erreur(400, 'Aucune image reçue : envoyez le fichier dans le champ "photo" (Body › Form)')
  }
  const utilisateur = await trouverUtilisateur(id)
  // L'image devient un texte "data:image/jpeg;base64,..." qu'un site peut afficher directement
  utilisateur.photo = `data:${fichier.mimetype};base64,${fichier.buffer.toString('base64')}`
  return await utilisateur.save()
}

// DELETE /api/profil/photo
const retirerPhoto = async (id) => {
  const utilisateur = await trouverUtilisateur(id)
  utilisateur.photo = undefined
  return await utilisateur.save()
}

// PUT /api/profil/mot-de-passe
const changerMotDePasse = async (id, ancien, nouveau) => {
  if (!ancien || !nouveau) {
    throw erreur(400, "L'ancien et le nouveau mot de passe sont obligatoires (ancienMotDePasse, nouveauMotDePasse)")
  }
  if (nouveau.length < 6) {
    throw erreur(400, 'Le nouveau mot de passe doit contenir au moins 6 caractères')
  }
  const utilisateur = await trouverUtilisateur(id)
  const correct = await bcrypt.compare(ancien, utilisateur.motDePasse)
  if (!correct) {
    throw erreur(400, "L'ancien mot de passe est incorrect")
  }
  utilisateur.motDePasse = await bcrypt.hash(nouveau, 10)
  await utilisateur.save()
}

module.exports = { voir, modifier, changerPhoto, retirerPhoto, changerMotDePasse }
