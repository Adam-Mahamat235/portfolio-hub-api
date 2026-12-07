// services/auth.service.js
// Rôle : logique métier : inscription, connexion et compte connecté
// Responsable : Adam

const bcrypt = require('bcryptjs')
const Utilisateur = require('../models/utilisateur.model')
const { creerJeton } = require('../utils/jeton')

// Créer une erreur avec un code HTTP
// (sera remplacé par utils/erreur.js de Pape Maguette quand il sera prêt)
const erreur = (statut, message) => {
  const e = new Error(message)
  e.statut = statut
  return e
}

// POST /api/auth/inscription
const inscrire = async (donnees) => {
  const { email, motDePasse, role, prenom, nom, entreprise } = donnees

  // 1. Champs obligatoires
  const manquants = ['email', 'motDePasse', 'role', 'prenom', 'nom'].filter((champ) => !donnees[champ])
  if (manquants.length > 0) {
    throw erreur(400, `Champs obligatoires manquants : ${manquants.join(', ')}`)
  }
  if (!['etudiant', 'recruteur'].includes(role)) {
    throw erreur(400, 'Le rôle doit être etudiant ou recruteur')
  }
  if (motDePasse.length < 6) {
    throw erreur(400, 'Le mot de passe doit contenir au moins 6 caractères')
  }

  // 2. Email déjà utilisé ?
  const existe = await Utilisateur.findOne({ email: email.toLowerCase().trim() })
  if (existe) {
    throw erreur(409, 'Un compte existe déjà avec cet email')
  }

  // 3. Mot de passe chiffré (jamais en clair)
  const motDePasseChiffre = await bcrypt.hash(motDePasse, 10)

  // 4. Création du compte (on ne prend que les champs autorisés)
  const utilisateur = await Utilisateur.create({
    email,
    motDePasse: motDePasseChiffre,
    role,
    prenom,
    nom,
    entreprise: role === 'recruteur' ? entreprise : undefined,
  })

  return { utilisateur, jeton: creerJeton(utilisateur) }
}

// POST /api/auth/connexion
const connecter = async (email, motDePasse) => {
  if (!email || !motDePasse) {
    throw erreur(400, "L'email et le mot de passe sont obligatoires")
  }

  const utilisateur = await Utilisateur.findOne({ email: email.toLowerCase().trim() })
  // Même message dans les deux cas : on ne dit pas si c'est l'email ou le mot de passe qui est faux
  if (!utilisateur) {
    throw erreur(401, 'Email ou mot de passe incorrect')
  }
  const correct = await bcrypt.compare(motDePasse, utilisateur.motDePasse)
  if (!correct) {
    throw erreur(401, 'Email ou mot de passe incorrect')
  }

  return { utilisateur, jeton: creerJeton(utilisateur) }
}

// GET /api/auth/moi
const moi = async (id) => {
  const utilisateur = await Utilisateur.findById(id)
  if (!utilisateur) {
    throw erreur(404, 'Utilisateur introuvable')
  }
  return utilisateur
}

module.exports = { inscrire, connecter, moi }
