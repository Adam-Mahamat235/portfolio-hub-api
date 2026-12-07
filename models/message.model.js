// models/message.model.js
// Rôle : schéma Mongoose d'un message de recrutement (ajout n°2)
// Responsable : Pape Maguette

const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema(
  {
    recruteur: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
    etudiant: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
    type: {
      type: String,
      enum: { values: ['entretien', 'recrutement'], message: "Le type doit être 'entretien' ou 'recrutement'" },
      required: [true, 'Le type est obligatoire'],
    },
    contenu: { type: String, required: [true, 'Le contenu est obligatoire'], trim: true },
    statut: { type: String, enum: ['en attente', 'accepté', 'refusé'], default: 'en attente' },
    reponse: { type: String, default: '' }, // phrase de l'étudiant
    reponduLe: { type: Date, default: null },
    vuParRecruteur: { type: Boolean, default: false },
  },
  { timestamps: true }
)

module.exports = mongoose.model('Message', messageSchema)