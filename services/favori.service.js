// services/favori.service.js
// Rôle : logique métier : favoris du recruteur
// Responsable : Pape Maguette

const mongoose = require('mongoose')
const Favori = require('../models/favori.model')
const Utilisateur = require('../models/utilisateur.model')
const Projet = require('../models/projet.model')
const { erreur } = require('../utils/erreur')

// GET /api/favoris : favoris du recruteur, avec le profil ou le projet correspondant
const lister = async (recruteurId) => {
  const favoris = await Favori.find({ recruteur: recruteurId }).sort({ createdAt: -1 })

  return await Promise.all(
    favoris.map(async (favori) => {
      const cible =
        favori.type === 'profil'
          ? await Utilisateur.findById(favori.cible)
          : await Projet.findById(favori.cible)
      return { ...favori.toJSON(), cible }
    })
  )
}

// POST /api/favoris  { type, cible }
const ajouter = async (recruteurId, { type, cible }) => {
  if (!['profil', 'projet'].includes(type)) {
    throw erreur(400, "Le type doit être 'profil' ou 'projet'")
  }
  if (!mongoose.isValidObjectId(cible)) {
    throw erreur(400, 'Identifiant de la cible invalide')
  }

  // La cible doit exister
  const existe =
    type === 'profil'
      ? await Utilisateur.exists({ _id: cible, role: 'etudiant' })
      : await Projet.exists({ _id: cible })
  if (!existe) {
    throw erreur(404, type === 'profil' ? 'Étudiant introuvable' : 'Projet introuvable')
  }

  // Déjà en favori ? -> 409
  const deja = await Favori.exists({ recruteur: recruteurId, type, cible })
  if (deja) {
    throw erreur(409, 'Ce favori existe déjà')
  }

  return await Favori.create({ recruteur: recruteurId, type, cible })
}

// DELETE /api/favoris/:id
const retirer = async (id, recruteurId) => {
  if (!mongoose.isValidObjectId(id)) {
    throw erreur(404, 'Favori introuvable')
  }
  const favori = await Favori.findById(id)
  if (!favori) {
    throw erreur(404, 'Favori introuvable')
  }
  if (favori.recruteur.toString() !== recruteurId) {
    throw erreur(403, 'Ce favori ne vous appartient pas')
  }
  await favori.deleteOne()
}

module.exports = { lister, ajouter, retirer }