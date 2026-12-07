// models/vue.model.js
// Rôle : schéma Mongoose d'une consultation (un recruteur a vu un profil ou un projet)
// Responsable : Adam

const mongoose = require('mongoose')

const vueSchema = new mongoose.Schema({
  recruteur: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  etudiant: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  projet: { type: mongoose.Schema.Types.ObjectId, ref: 'Projet', default: null }, // null = vue du profil
  vueLe: { type: Date, default: Date.now },
})

module.exports = mongoose.model('Vue', vueSchema)
