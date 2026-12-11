// controllers/vue.controller.js
// Rôle : recevoir la requête et renvoyer la réponse : statistiques de consultation (tableau de bord de l'étudiant)
// Responsable : Adam

const vueService = require('../services/vue.service')

// GET /api/statistiques
const statistiques = async (req, res) => {
  try {
    const resultat = await vueService.statistiques(req.utilisateur.id)
    res.status(200).send(resultat)
  } catch (error) {
    console.error(error)
    res.status(error.statut || 500).send({ message: error.statut ? error.message : 'Erreur du serveur' })
  }
}

module.exports = { statistiques }
