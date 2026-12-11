// controllers/auth.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : inscription, connexion et compte connecté
// Responsable : Adam

const authService = require('../services/auth.service')

// POST /api/auth/inscription
const inscription = async (req, res, next) => {
  try {
    const resultat = await authService.inscrire(req.body)
    res.status(201).send(resultat)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// POST /api/auth/connexion
const connexion = async (req, res, next) => {
  try {
    const resultat = await authService.connecter(req.body.email, req.body.motDePasse)
    res.status(200).send(resultat)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

// GET /api/auth/moi
const moi = async (req, res, next) => {
  try {
    const utilisateur = await authService.moi(req.utilisateur.id)
    res.status(200).send(utilisateur)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

module.exports = { inscription, connexion, moi }
