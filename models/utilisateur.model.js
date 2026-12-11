// models/utilisateur.model.js
// Rôle : schéma Mongoose d'un compte (étudiant ou recruteur) avec son profil
// Responsable : Adam

const mongoose = require('mongoose')

// Un lien doit commencer par http:// ou https://
const lienValide = {
  validator: (valeur) => !valeur || /^https?:\/\/\S+$/.test(valeur),
  message: 'Le lien doit commencer par http:// ou https://',
}

// ----- Parcours (ajout n°1) : sous-documents -----
const experienceSchema = new mongoose.Schema({
  poste: { type: String, required: [true, 'Le poste est obligatoire'], trim: true },
  entreprise: { type: String, trim: true },
  type: { type: String, trim: true }, // Stage, CDD, CDI, Freelance...
  ville: { type: String, trim: true },
  debut: { type: String }, // ex : "2025-06"
  fin: { type: String },
  description: { type: String, trim: true },
})

const formationSchema = new mongoose.Schema({
  diplome: { type: String, required: [true, 'Le diplôme est obligatoire'], trim: true },
  etablissement: { type: String, trim: true },
  debut: { type: String },
  fin: { type: String },
})

const certificatSchema = new mongoose.Schema({
  nom: { type: String, required: [true, 'Le nom du certificat est obligatoire'], trim: true },
  organisme: { type: String, trim: true },
  date: { type: String },
  lien: { type: String, trim: true, validate: lienValide },
})

const langueSchema = new mongoose.Schema(
  {
    langue: { type: String, required: true, trim: true },
    niveau: { type: String, trim: true },
  },
  { _id: false }
)

// ----- Compte -----
const utilisateurSchema = new mongoose.Schema(
  {
    // Champs communs
    email: {
      type: String,
      required: [true, "L'email est obligatoire"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "L'email n'est pas valide"],
    },
    motDePasse: { type: String, required: [true, 'Le mot de passe est obligatoire'] },
    role: {
      type: String,
      required: [true, 'Le rôle est obligatoire'],
      enum: { values: ['etudiant', 'recruteur'], message: 'Le rôle doit être etudiant ou recruteur' },
    },
    prenom: { type: String, required: [true, 'Le prénom est obligatoire'], trim: true },
    nom: { type: String, required: [true, 'Le nom est obligatoire'], trim: true },

    // Recruteur
    entreprise: { type: String, trim: true },

    // Profil de l'étudiant
    titre: { type: String, trim: true },
    bio: { type: String, trim: true },
    ville: { type: String, trim: true },
    competences: [{ type: String, trim: true }],
    langues: [langueSchema],
    niveauExperience: {
      type: String,
      enum: { values: ['aucune', 'stage', 'emploi'], message: 'Niveau : aucune, stage ou emploi' },
    },
    lienGithub: { type: String, trim: true, validate: lienValide },
    lienLinkedin: { type: String, trim: true, validate: lienValide },
    photo: { type: String }, // image en base64

    // Parcours (ajout n°1)
    experiences: [experienceSchema],
    formations: [formationSchema],
    certificats: [certificatSchema],
  },
  {
    timestamps: true,
    toJSON: {
      // On ne renvoie jamais le mot de passe (même chiffré)
      transform(doc, ret) {
        delete ret.motDePasse
        delete ret.__v
        return ret
      },
    },
  }
)

module.exports = mongoose.model('Utilisateur', utilisateurSchema)
