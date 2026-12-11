// routes/vue.routes.js
// Rôle : déclarer les routes : statistiques de consultation (tableau de bord de l'étudiant)
// Responsable : Adam

const express = require('express')
const { statistiques } = require('../controllers/vue.controller')
const { authentifier } = require('../middlewares/authentification')
const { exigerRole } = require('../middlewares/roles')

const router = express.Router()

// Étudiant connecté uniquement (sinon 401 ou 403)
router.get('/', authentifier, exigerRole('etudiant'), statistiques)

module.exports = router
