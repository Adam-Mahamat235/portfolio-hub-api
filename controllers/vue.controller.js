// controllers/vue.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : statistiques de consultation (tableau de bord de l'étudiant)
// Responsable : Adam

const vueService = require('../services/vue.service')

// GET /api/statistiques
const statistiques = async (req, res, next) => {
  try {
    const resultat = await vueService.statistiques(req.utilisateur.id)
    res.status(200).send(resultat)
  } catch (error) {
    next(error) // -> middlewares/erreurs.js
  }
}

module.exports = { statistiques }
