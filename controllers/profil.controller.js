// controllers/profil.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : profil et portfolio de l'étudiant connecté (+ photo, ajout n°1)
// Responsable : Adam

const profilService = require('../services/profil.service')

// GET /api/profil
const voir = async (req, res, next) => {
  try {
    const profil = await profilService.voir(req.utilisateur.id)
    res.status(200).send(profil)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// PUT /api/profil
const modifier = async (req, res, next) => {
  try {
    const profil = await profilService.modifier(req.utilisateur.id, req.body)
    res.status(200).send(profil)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// PUT /api/profil/photo
const changerPhoto = async (req, res, next) => {
  try {
    const profil = await profilService.changerPhoto(req.utilisateur.id, req.file)
    res.status(200).send({ message: 'Photo enregistrée', photo: profil.photo })
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// DELETE /api/profil/photo
const retirerPhoto = async (req, res, next) => {
  try {
    await profilService.retirerPhoto(req.utilisateur.id)
    res.status(204).send()
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// PUT /api/profil/mot-de-passe
const changerMotDePasse = async (req, res, next) => {
  try {
    await profilService.changerMotDePasse(req.utilisateur.id, req.body.ancienMotDePasse, req.body.nouveauMotDePasse)
    res.status(200).send({ message: 'Mot de passe modifié' })
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

module.exports = { voir, modifier, changerPhoto, retirerPhoto, changerMotDePasse }
