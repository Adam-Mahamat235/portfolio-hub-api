// routes/auth.routes.js
// Rôle : déclarer les routes : inscription, connexion et compte connecté
// Responsable : Adam

const express = require('express')
const { inscription, connexion, moi } = require('../controllers/auth.controller')
const { authentifier } = require('../middlewares/authentification')

const router = express.Router()

router.post('/inscription', inscription) // public
router.post('/connexion', connexion) // public
router.get('/moi', authentifier, moi) // connecté

module.exports = router
