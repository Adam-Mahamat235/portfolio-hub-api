// services/message.service.js
// Rôle : logique métier : messages de recrutement (ajout n°2)
// Responsable : Pape Maguette

const mongoose = require('mongoose')
const Message = require('../models/message.model')
const Utilisateur = require('../models/utilisateur.model')
const { erreur } = require('../utils/erreur')

// POST /api/messages  { etudiant, type, contenu }
const envoyer = async (recruteurId, { etudiant, type, contenu }) => {
  if (!mongoose.isValidObjectId(etudiant)) {
    throw erreur(400, "Identifiant de l'étudiant invalide")
  }
  const existe = await Utilisateur.exists({ _id: etudiant, role: 'etudiant' })
  if (!existe) {
    throw erreur(404, 'Étudiant introuvable')
  }
  return await Message.create({ recruteur: recruteurId, etudiant, type, contenu })
}

// GET /api/messages : reçus (étudiant) ou envoyés (recruteur)
const lister = async (utilisateur) => {
  if (utilisateur.role === 'etudiant') {
    return await Message.find({ etudiant: utilisateur.id })
      .populate('recruteur', 'prenom nom entreprise')
      .sort({ createdAt: -1 })
  }

  const messages = await Message.find({ recruteur: utilisateur.id })
    .populate('etudiant', 'prenom nom titre')
    .sort({ createdAt: -1 })

  // Les réponses reçues sont marquées comme vues (après avoir préparé la liste)
  await Message.updateMany(
    { recruteur: utilisateur.id, statut: { $ne: 'en attente' }, vuParRecruteur: false },
    { vuParRecruteur: true }
  )
  return messages
}

// PUT /api/messages/:id/reponse  { statut, reponse }
const repondre = async (id, etudiantId, { statut, reponse }) => {
  if (!['accepté', 'refusé'].includes(statut)) {
    throw erreur(400, "Le statut doit être 'accepté' ou 'refusé'")
  }
  if (!mongoose.isValidObjectId(id)) {
    throw erreur(404, 'Message introuvable')
  }
  const message = await Message.findById(id)
  if (!message) {
    throw erreur(404, 'Message introuvable')
  }
  if (message.etudiant.toString() !== etudiantId) {
    throw erreur(403, 'Ce message ne vous est pas destiné')
  }
  if (message.statut !== 'en attente') {
    throw erreur(409, 'Vous avez déjà répondu à ce message')
  }

  message.statut = statut
  message.reponse = reponse
  message.reponduLe = new Date()
  return await message.save()
}

module.exports = { envoyer, lister, repondre }