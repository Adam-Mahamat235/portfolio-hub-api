// controllers/projet.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : projets de l'étudiant connecté
// Responsable : Adam

const projetService = require('../services/projet.service')

// POST /api/projets
const creer = async (req, res, next) => {
  try {
    const projet = await projetService.creer(req.utilisateur.id, req.body)
    res.status(201).send(projet)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// GET /api/projets
const mesProjets = async (req, res, next) => {
  try {
    const projets = await projetService.mesProjets(req.utilisateur.id)
    res.status(200).send(projets)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// GET /api/projets/:id
const detail = async (req, res, next) => {
  try {
    const projet = await projetService.detail(req.params.id, req.utilisateur.id)
    res.status(200).send(projet)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// PUT /api/projets/:id
const modifier = async (req, res, next) => {
  try {
    const projet = await projetService.modifier(req.params.id, req.utilisateur.id, req.body)
    res.status(200).send(projet)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// DELETE /api/projets/:id
const supprimer = async (req, res, next) => {
  try {
    await projetService.supprimer(req.params.id, req.utilisateur.id)
    res.status(204).send() // 204 = supprimé, pas de contenu à renvoyer
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

module.exports = { creer, mesProjets, detail, modifier, supprimer }
