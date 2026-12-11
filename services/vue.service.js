// services/vue.service.js
// Rôle : logique métier : statistiques de consultation (tableau de bord de l'étudiant)
// Responsable : Adam

const mongoose = require('mongoose')
const Vue = require('../models/vue.model')
const Projet = require('../models/projet.model')

// Enregistrer une consultation (à appeler quand un recruteur ouvre un profil ou un projet)
// Utilisée par le module "etudiant" de Pape Maguette.
// Si le même recruteur revoit la même page dans les 30 minutes, on ne compte pas une 2e vue.
const enregistrer = async (recruteurId, etudiantId, projetId = null) => {
  const ilYa30Minutes = new Date(Date.now() - 30 * 60 * 1000)
  const recente = await Vue.findOne({
    recruteur: recruteurId,
    etudiant: etudiantId,
    projet: projetId,
    vueLe: { $gte: ilYa30Minutes },
  })
  if (recente) return recente
  return await Vue.create({ recruteur: recruteurId, etudiant: etudiantId, projet: projetId })
}

// GET /api/statistiques
const statistiques = async (etudiantId) => {
  const id = new mongoose.Types.ObjectId(etudiantId)

  // Mes projets (pour avoir aussi ceux qui n'ont aucune vue)
  const mesProjets = await Projet.find({ etudiant: id }).select('titre').sort({ createdAt: -1 })
  const idsProjets = mesProjets.map((p) => p._id)

  // Chiffres principaux
  const vuesProfil = await Vue.countDocuments({ etudiant: id, projet: null })
  const vuesProjets = await Vue.countDocuments({ etudiant: id, projet: { $ne: null } })
  const recruteurs = await Vue.distinct('recruteur', { etudiant: id })

  // Nombre de fois où mon profil ou mes projets ont été mis en favori
  // (on lit directement la collection "favoris" du module de Pape Maguette)
  const misEnFavori = await mongoose.connection.db.collection('favoris').countDocuments({
    $or: [
      { type: 'profil', cible: id },
      { type: 'projet', cible: { $in: idsProjets } },
    ],
  })

  // Vues par projet
  const comptes = await Vue.aggregate([
    { $match: { etudiant: id, projet: { $ne: null } } },
    { $group: { _id: '$projet', vues: { $sum: 1 } } },
  ])
  const vuesParProjet = mesProjets.map((projet) => {
    const trouve = comptes.find((c) => c._id.equals(projet._id))
    return { projet: projet._id, titre: projet.titre, vues: trouve ? trouve.vues : 0 }
  })

  // Les 10 dernières consultations, avec le nom du recruteur et le projet vu
  const dernieresConsultations = await Vue.find({ etudiant: id })
    .sort({ vueLe: -1 })
    .limit(10)
    .populate('recruteur', 'prenom nom entreprise')
    .populate('projet', 'titre')

  return {
    recruteursUniques: recruteurs.length,
    vuesProfil,
    vuesProjets,
    vuesTotales: vuesProfil + vuesProjets,
    misEnFavori,
    vuesParProjet,
    dernieresConsultations: dernieresConsultations.map((v) => ({
      recruteur: v.recruteur,
      projet: v.projet ? v.projet.titre : null, // null = le recruteur a vu le profil
      vueLe: v.vueLe,
    })),
  }
}

module.exports = { enregistrer, statistiques }
