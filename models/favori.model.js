// models/favori.model.js
// Rôle : schéma Mongoose d'un favori de recruteur
// Responsable : Pape Maguette

const mongoose = require('mongoose')

const favoriSchema = new mongoose.Schema(
  {
    recruteur: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
    type: {
      type: String,
      enum: { values: ['profil', 'projet'], message: "Le type doit être 'profil' ou 'projet'" },
      required: [true, 'Le type est obligatoire'],
    },
    cible: { type: mongoose.Schema.Types.ObjectId, required: [true, 'La cible est obligatoire'] }, // id du profil ou du projet
  },
  { timestamps: true }
)

// Un recruteur ne peut pas ajouter deux fois le même favori (doublon -> 409)
favoriSchema.index({ recruteur: 1, type: 1, cible: 1 }, { unique: true })

module.exports = mongoose.model('Favori', favoriSchema)