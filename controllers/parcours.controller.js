// controllers/parcours.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : Mon parcours (expériences, formations, certificats) — ajout n°1
// Responsable : Adam

const parcoursService = require('../services/parcours.service')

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

// GET /api/parcours
const voir = async (req, res) => {
  try {
    const parcours = await parcoursService.voir(req.utilisateur.id)
    res.status(200).send(parcours)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// POST /api/parcours/:section
const ajouter = async (req, res) => {
  try {
    const element = await parcoursService.ajouter(req.utilisateur.id, req.params.section, req.body)
    res.status(201).send(element)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// PUT /api/parcours/:section/:id
const modifier = async (req, res) => {
  try {
    const element = await parcoursService.modifier(req.utilisateur.id, req.params.section, req.params.id, req.body)
    res.status(200).send(element)
  } catch (error) {
    envoyerErreur(res, error)
  }
}

// DELETE /api/parcours/:section/:id
const supprimer = async (req, res) => {
  try {
    await parcoursService.supprimer(req.utilisateur.id, req.params.section, req.params.id)
    res.status(204).send()
  } catch (error) {
    envoyerErreur(res, error)
  }
}

module.exports = { voir, ajouter, modifier, supprimer }
