// utils/erreur.js
// Rôle : créer une erreur avec un code HTTP
// Responsable : Pape Maguette

const erreur = (statut, message) => {
  const error = new Error(message)
  error.statut = statut
  return error
}

module.exports = { erreur }