// controllers/message.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : messages de recrutement
// Responsable : Pape Maguette

const messageService = require('../services/message.service')

// POST /api/messages
const envoyer = async (req, res, next) => {
  try {
    const message = await messageService.envoyer(req.utilisateur.id, req.body)
    res.status(201).send(message)
  } catch (error) {
    next(error)
  }
}

// GET /api/messages
const lister = async (req, res, next) => {
  try {
    const messages = await messageService.lister(req.utilisateur)
    res.status(200).send(messages)
  } catch (error) {
    next(error)
  }
}

// PUT /api/messages/:id/reponse
const repondre = async (req, res, next) => {
  try {
    const message = await messageService.repondre(req.params.id, req.utilisateur.id, req.body)
    res.status(200).send(message)
  } catch (error) {
    next(error)
  }
}

module.exports = { envoyer, lister, repondre }