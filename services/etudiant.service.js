// services/etudiant.service.js
// Rôle : logique métier : consultation et recherche des profils par le recruteur
// Responsable : Pape Maguette

const mongoose = require('mongoose')
const Utilisateur = require('../models/utilisateur.model')
const Projet = require('../models/projet.model')
const Vue = require('../models/vue.model')
const { erreur } = require('../utils/erreur')

// Empêcher les caractères spéciaux d'une recherche d'être pris pour une expression régulière
const echapper = (texte) => texte.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Trouver un étudiant par son id (404 si absent ou si ce n'est pas un étudiant)
const trouverEtudiant = async (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw erreur(404, 'Étudiant introuvable')
  }
  const etudiant = await Utilisateur.findOne({ _id: id, role: 'etudiant' })
  if (!etudiant) {
    throw erreur(404, 'Étudiant introuvable')
  }
  return etudiant
}

// GET /api/etudiants?q=&competence=&niveau=&ville=
const rechercher = async ({ q, competence, niveau, ville }) => {
  const filtre = { role: 'etudiant' }

  if (q) {
    const motif = new RegExp(echapper(q), 'i')
    filtre.$or = [
      { prenom: motif },
      { nom: motif },
      { titre: motif },
      { bio: motif },
      { competences: motif },
    ]
  }
  if (competence) filtre.competences = new RegExp(echapper(competence), 'i')
  if (niveau) filtre.niveauExperience = niveau
  if (ville) filtre.ville = new RegExp(echapper(ville), 'i')

  return await Utilisateur.find(filtre).sort({ createdAt: -1 })
}

// GET /api/etudiants/:id  (enregistre une vue du profil)
const voirProfil = async (id, recruteurId) => {
  const etudiant = await trouverEtudiant(id)
  await Vue.create({ recruteur: recruteurId, etudiant: etudiant._id, projet: null })
  const projets = await Projet.find({ etudiant: etudiant._id }).sort({ createdAt: -1 })
  return { ...etudiant.toJSON(), projets }
}

// GET /api/etudiants/:id/projets
const projetsDe = async (id) => {
  const etudiant = await trouverEtudiant(id)
  return await Projet.find({ etudiant: etudiant._id }).sort({ createdAt: -1 })
}

// GET /api/etudiants/:id/projets/:projetId  (enregistre une vue du projet)
const detailProjet = async (id, projetId, recruteurId) => {
  const etudiant = await trouverEtudiant(id)
  if (!mongoose.isValidObjectId(projetId)) {
    throw erreur(404, 'Projet introuvable')
  }
  const projet = await Projet.findOne({ _id: projetId, etudiant: etudiant._id })
  if (!projet) {
    throw erreur(404, 'Projet introuvable')
  }
  await Vue.create({ recruteur: recruteurId, etudiant: etudiant._id, projet: projet._id })
  return projet
}

module.exports = { rechercher, voirProfil, projetsDe, detailProjet }