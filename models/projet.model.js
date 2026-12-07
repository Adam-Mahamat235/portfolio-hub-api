// models/projet.model.js
// Rôle : schéma Mongoose d'un projet d'étudiant
// Responsable : Adam

const mongoose = require('mongoose')

// Un lien doit commencer par http:// ou https://
const lienValide = {
  validator: (valeur) => !valeur || /^https?:\/\/\S+$/.test(valeur),
  message: 'Le lien doit commencer par http:// ou https://',
}

const projetSchema = new mongoose.Schema(
  {
    titre: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    resume: { type: String, required: [true, 'Le résumé est obligatoire'], trim: true },
    description: { type: String, trim: true },
    technologies: {
      type: [{ type: String, trim: true }],
      validate: {
        validator: (liste) => liste.length > 0,
        message: 'Indiquez au moins une technologie',
      },
    },
    categorie: {
      type: String,
      enum: { values: ['Web', 'Mobile', 'API', 'Data', 'Autre'], message: 'Catégorie : Web, Mobile, API, Data ou Autre' },
      default: 'Web',
    },
    statut: {
      type: String,
      enum: { values: ['en cours', 'terminé'], message: 'Statut : en cours ou terminé' },
      default: 'en cours',
    },
    dateDebut: { type: Date },
    dateFin: {
      type: Date,
      validate: {
        // this = le projet (à la création et avec .save())
        validator: function (fin) {
          return !fin || !this.dateDebut || fin >= this.dateDebut
        },
        message: 'La date de fin doit être après la date de début',
      },
    },
    lienGithub: { type: String, trim: true, validate: lienValide },
    lienDemo: { type: String, trim: true, validate: lienValide },

    // Propriétaire du projet
    etudiant: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur', required: true },
  },
  {
    timestamps: true,
    toJSON: {
      transform(doc, ret) {
        delete ret.__v
        return ret
      },
    },
  }
)

module.exports = mongoose.model('Projet', projetSchema)
