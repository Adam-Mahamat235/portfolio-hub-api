// controllers/profil.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : profil et portfolio de l'étudiant connecté (+ photo, ajout n°1)
// Responsable : Adam

const profilService = require('../services/profil.service')

// Renvoyer une erreur avec le bon code HTTP
// (sera remplacé par middlewares/erreurs.js de Pape Maguette quand il sera prêt)
const envoyerErreur = (res, error) => {
  let statut = error.statut || 500
  let message = error.message
  if (error.name === 'ValidationError') {
    statut = 400
    message = Object.values(error.errors)
      .map((e) => (e.name === 'CastError' ? `Valeur invalide pour le champ ${e.path}` : e.message))
      .join(', ')
  }
  if (statut === 500) {
    console.error(error)
    message = 'Erreur du serveur'
  }
  res.status(statut).send({ message })
}

// GET /api/profil
const voir = async (req, res) => {
  try {
    const profil = await profilService.voir(req.utilisateur.id)
    res.status(200).send(profil)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// PUT /api/profil
const modifier = async (req, res) => {
  try {
    const profil = await profilService.modifier(req.utilisateur.id, req.body)
    res.status(200).send(profil)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// PUT /api/profil/photo
const changerPhoto = async (req, res) => {
  try {
    const profil = await profilService.changerPhoto(req.utilisateur.id, req.file)
    res.status(200).send({ message: 'Photo enregistrée', photo: profil.photo })
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// DELETE /api/profil/photo
const retirerPhoto = async (req, res) => {
  try {
    await profilService.retirerPhoto(req.utilisateur.id)
    res.status(204).send()
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// PUT /api/profil/mot-de-passe
const changerMotDePasse = async (req, res) => {
  try {
    await profilService.changerMotDePasse(req.utilisateur.id, req.body.ancienMotDePasse, req.body.nouveauMotDePasse)
    res.status(200).send({ message: 'Mot de passe modifié' })
  } catch (error) {
    envoyerErreur(res, error)
  }
}

module.exports = { voir, modifier, changerPhoto, retirerPhoto, changerMotDePasse }
