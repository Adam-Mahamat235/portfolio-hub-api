// middlewares/erreurs.js
// Rôle : gestion centrale des erreurs
// Responsable : Pape Maguette

// Adresse inconnue -> 404
const routeIntrouvable = (req, res) => {
  res.status(404).send({ message: `Route introuvable : ${req.method} ${req.originalUrl}` })
}

// Toutes les erreurs arrivent ici et repartent avec le bon code HTTP
const gererErreurs = (error, req, res, next) => {
  let statut = error.statut || 500
  let message = error.message

  // JSON mal écrit dans le client REST -> 400
  if (error.type === 'entity.parse.failed') {
    statut = 400
    message = "Le corps de la requête n'est pas un JSON valide"
  }

  // Champ invalide ou manquant selon le modèle -> 400
  if (error.name === 'ValidationError') {
    statut = 400
    message = Object.values(error.errors)
      .map((e) => (e.name === 'CastError' ? `Valeur invalide pour le champ ${e.path}` : e.message))
      .join(', ')
  }

  // Identifiant mal formé -> 400
  if (error.name === 'CastError') {
    statut = 400
    message = `Valeur invalide pour le champ ${error.path}`
  }

  // Doublon (index unique) -> 409
  if (error.code === 11000) {
    statut = 409
    message = 'Cet élément existe déjà'
  }

  // Erreur non prévue -> 500 (on ne montre pas les détails)
  if (statut === 500) {
    console.error(error)
    message = 'Erreur du serveur'
  }

  res.status(statut).send({ message })
}

module.exports = { routeIntrouvable, gererErreurs }