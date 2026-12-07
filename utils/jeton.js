// utils/jeton.js
// Rôle : créer le jeton JWT à la connexion
// Responsable : Adam

const jwt = require('jsonwebtoken')

const creerJeton = (utilisateur) => {
  return jwt.sign(
    { id: utilisateur._id, role: utilisateur.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_DUREE || '8h' }
  )
}

module.exports = { creerJeton }
