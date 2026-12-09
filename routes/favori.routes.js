// routes/favori.routes.js
// Rôle : déclarer les routes : favoris du recruteur
// Responsable : Pape Maguette

const express = require('express')
const { lister, ajouter, retirer } = require('../controllers/favori.controller')
const { authentifier } = require('../middlewares/authentification')
const { exigerRole } = require('../middlewares/roles')
const { champsObligatoires } = require('../middlewares/validation')

const router = express.Router()

// Toutes ces routes : recruteur connecté uniquement (sinon 401 ou 403)
router.use(authentifier, exigerRole('recruteur'))

router.get('/', lister)
router.post('/', champsObligatoires('type', 'cible'), ajouter)
router.delete('/:id', retirer)

module.exports = router