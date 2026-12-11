// controllers/parcours.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : Mon parcours (expériences, formations, certificats) — ajout n°1
// Responsable : Adam

const parcoursService = require('../services/parcours.service')

// GET /api/parcours
const voir = async (req, res, next) => {
  try {
    const parcours = await parcoursService.voir(req.utilisateur.id)
    res.status(200).send(parcours)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// POST /api/parcours/:section
const ajouter = async (req, res, next) => {
  try {
    const element = await parcoursService.ajouter(req.utilisateur.id, req.params.section, req.body)
    res.status(201).send(element)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// PUT /api/parcours/:section/:id
const modifier = async (req, res, next) => {
  try {
    const element = await parcoursService.modifier(req.utilisateur.id, req.params.section, req.params.id, req.body)
    res.status(200).send(element)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// DELETE /api/parcours/:section/:id
const supprimer = async (req, res, next) => {
  try {
    await parcoursService.supprimer(req.utilisateur.id, req.params.section, req.params.id)
    res.status(204).send()
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

module.exports = { voir, ajouter, modifier, supprimer }
