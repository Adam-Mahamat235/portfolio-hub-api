// controllers/projet.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : projets de l'étudiant connecté
// Responsable : Adam

const projetService = require('../services/projet.service')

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
  if (error.name === 'CastError') {
    statut = 400
    message = `Valeur invalide pour le champ ${error.path}`
  }
  if (statut === 500) {
    console.error(error)
    message = 'Erreur du serveur'
  }
  res.status(statut).send({ message })
}

// POST /api/projets
const creer = async (req, res) => {
  try {
    const projet = await projetService.creer(req.utilisateur.id, req.body)
    res.status(201).send(projet)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// GET /api/projets
const mesProjets = async (req, res) => {
  try {
    const projets = await projetService.mesProjets(req.utilisateur.id)
    res.status(200).send(projets)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// GET /api/projets/:id
const detail = async (req, res) => {
  try {
    const projet = await projetService.detail(req.params.id, req.utilisateur.id)
    res.status(200).send(projet)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// PUT /api/projets/:id
const modifier = async (req, res) => {
  try {
    const projet = await projetService.modifier(req.params.id, req.utilisateur.id, req.body)
    res.status(200).send(projet)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// DELETE /api/projets/:id
const supprimer = async (req, res) => {
  try {
    await projetService.supprimer(req.params.id, req.utilisateur.id)
    res.status(204).send() // 204 = supprimé, pas de contenu à renvoyer
  } catch (error) {
    envoyerErreur(res, error)
  }
}

module.exports = { creer, mesProjets, detail, modifier, supprimer }
