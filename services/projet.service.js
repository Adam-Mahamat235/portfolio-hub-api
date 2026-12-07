// services/projet.service.js
// Rôle : logique métier : projets de l'étudiant connecté
// Responsable : Adam

const mongoose = require('mongoose')
const Projet = require('../models/projet.model')
const Vue = require('../models/vue.model')

// Créer une erreur avec un code HTTP
// (sera remplacé par utils/erreur.js de Pape Maguette quand il sera prêt)
const erreur = (statut, message) => {
  const e = new Error(message)
  e.statut = statut
  return e
}

// Champs que l'étudiant a le droit d'envoyer
const CHAMPS = ['titre', 'resume', 'description', 'technologies', 'categorie', 'statut', 'dateDebut', 'dateFin', 'lienGithub', 'lienDemo']

// Garder seulement les champs autorisés (on ne peut pas changer "etudiant" par exemple)
const nettoyer = (donnees) => {
  const propre = {}
  CHAMPS.forEach((champ) => {
    if (donnees[champ] !== undefined) propre[champ] = donnees[champ]
  })
  // Accepter aussi "React, Node.js" (texte) en plus de ["React", "Node.js"] (tableau)
  if (typeof propre.technologies === 'string') {
    propre.technologies = propre.technologies.split(',').map((t) => t.trim()).filter(Boolean)
  }
  return propre
}

// Trouver un projet et vérifier qu'il appartient à l'étudiant connecté
const trouverMien = async (id, etudiantId) => {
  if (!mongoose.isValidObjectId(id)) {
    throw erreur(404, 'Projet introuvable')
  }
  const projet = await Projet.findById(id)
  if (!projet) {
    throw erreur(404, 'Projet introuvable')
  }
  if (projet.etudiant.toString() !== etudiantId) {
    throw erreur(403, "Ce projet ne vous appartient pas")
  }
  return projet
}

// POST /api/projets
const creer = async (etudiantId, donnees) => {
  return await Projet.create({ ...nettoyer(donnees), etudiant: etudiantId })
}

// GET /api/projets
const mesProjets = async (etudiantId) => {
  return await Projet.find({ etudiant: etudiantId }).sort({ createdAt: -1 })
}

// GET /api/projets/:id
const detail = async (id, etudiantId) => {
  return await trouverMien(id, etudiantId)
}

// PUT /api/projets/:id
const modifier = async (id, etudiantId, donnees) => {
  const projet = await trouverMien(id, etudiantId)
  Object.assign(projet, nettoyer(donnees))
  return await projet.save() // save() relance les validations du modèle
}

// DELETE /api/projets/:id
const supprimer = async (id, etudiantId) => {
  const projet = await trouverMien(id, etudiantId)
  await projet.deleteOne()
  // Supprimer aussi les vues liées à ce projet
  await Vue.deleteMany({ projet: projet._id })
  // À ajouter quand le modèle favori de Pape Maguette sera prêt :
  // await Favori.deleteMany({ type: 'projet', cible: projet._id })
}

module.exports = { creer, mesProjets, detail, modifier, supprimer }
