// middlewares/authentification.js
// Rôle : vérifier le jeton JWT envoyé dans l'en-tête Authorization
// Responsable : Adam

const jwt = require('jsonwebtoken')

const authentifier = (req, res, next) => {
  const entete = req.headers.authorization

  // En-tête attendu : "Authorization: Bearer <jeton>"
  if (!entete || !entete.startsWith('Bearer ')) {
    return res.status(401).send({ message: 'Connexion requise : jeton manquant' })
  }

  try {
    const jeton = entete.split(' ')[1]
    const donnees = jwt.verify(jeton, process.env.JWT_SECRET)
    req.utilisateur = { id: donnees.id, role: donnees.role }
    next()
  } catch (error) {
    res.status(401).send({ message: 'Jeton invalide ou expiré' })
  }
}

module.exports = { authentifier }
