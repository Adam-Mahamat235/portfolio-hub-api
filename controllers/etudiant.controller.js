// controllers/etudiant.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : consultation et recherche des profils
// Responsable : Pape Maguette

const etudiantService = require('../services/etudiant.service')

// GET /api/etudiants
const rechercher = async (req, res, next) => {
  try {
    const etudiants = await etudiantService.rechercher(req.query)
    res.status(200).send(etudiants)
  } catch (error) {
    next(error)
  }
}

// GET /api/etudiants/:id
const voirProfil = async (req, res, next) => {
  try {
    const profil = await etudiantService.voirProfil(req.params.id, req.utilisateur.id)
    res.status(200).send(profil)
  } catch (error) {
    next(error)
  }
}

// GET /api/etudiants/:id/projets
const projetsDe = async (req, res, next) => {
  try {
    const projets = await etudiantService.projetsDe(req.params.id)
    res.status(200).send(projets)
  } catch (error) {
    next(error)
  }
}

// GET /api/etudiants/:id/projets/:projetId
const detailProjet = async (req, res, next) => {
  try {
    const projet = await etudiantService.detailProjet(req.params.id, req.params.projetId, req.utilisateur.id)
    res.status(200).send(projet)
  } catch (error) {
    next(error)
  }
}

module.exports = { rechercher, voirProfil, projetsDe, detailProjet }