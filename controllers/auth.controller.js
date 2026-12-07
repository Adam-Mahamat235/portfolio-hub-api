// controllers/auth.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : inscription, connexion et compte connecté
// Responsable : Adam

const authService = require('../services/auth.service')

// Renvoyer une erreur avec le bon code HTTP
// (sera remplacé par middlewares/erreurs.js de Pape Maguette quand il sera prêt)
const envoyerErreur = (res, error) => {
  let statut = error.statut || 500
  let message = error.message
  if (error.name === 'ValidationError') {
    // règle du modèle non respectée : on garde seulement nos messages
    statut = 400
    message = Object.values(error.errors).map((e) => e.message).join(', ')
  }
  if (error.code === 11000) {
    statut = 409
    message = 'Un compte existe déjà avec cet email'
  }
  if (statut === 500) {
    console.error(error)
    message = 'Erreur du serveur'
  }
  res.status(statut).send({ message })
}

// POST /api/auth/inscription
const inscription = async (req, res) => {
  try {
    const resultat = await authService.inscrire(req.body)
    res.status(201).send(resultat)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// POST /api/auth/connexion
const connexion = async (req, res) => {
  try {
    const resultat = await authService.connecter(req.body.email, req.body.motDePasse)
    res.status(200).send(resultat)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// GET /api/auth/moi
const moi = async (req, res) => {
  try {
    const utilisateur = await authService.moi(req.utilisateur.id)
    res.status(200).send(utilisateur)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

module.exports = { inscription, connexion, moi }
