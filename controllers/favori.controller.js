// controllers/favori.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : favoris du recruteur
// Responsable : Pape Maguette

const favoriService = require('../services/favori.service')

// GET /api/favoris
const lister = async (req, res, next) => {
  try {
    const favoris = await favoriService.lister(req.utilisateur.id)
    res.status(200).send(favoris)
  } catch (error) {
    next(error)
  }
}

// POST /api/favoris
const ajouter = async (req, res, next) => {
  try {
    const favori = await favoriService.ajouter(req.utilisateur.id, req.body)
    res.status(201).send(favori)
  } catch (error) {
    next(error)
  }
}

// DELETE /api/favoris/:id
const retirer = async (req, res, next) => {
  try {
    await favoriService.retirer(req.params.id, req.utilisateur.id)
    res.status(204).send()
  } catch (error) {
    next(error)
  }
}

module.exports = { lister, ajouter, retirer }