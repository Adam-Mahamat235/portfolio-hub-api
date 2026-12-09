// routes/message.routes.js
// Rôle : déclarer les routes : messages de recrutement (ajout n°2)
// Responsable : Pape Maguette

const express = require('express')
const { envoyer, lister, repondre } = require('../controllers/message.controller')
const { authentifier } = require('../middlewares/authentification')
const { exigerRole } = require('../middlewares/roles')
const { champsObligatoires } = require('../middlewares/validation')

const router = express.Router()

router.use(authentifier)

router.post('/', exigerRole('recruteur'), champsObligatoires('etudiant', 'type', 'contenu'), envoyer)
router.get('/', exigerRole('etudiant', 'recruteur'), lister)
router.put('/:id/reponse', exigerRole('etudiant'), champsObligatoires('statut', 'reponse'), repondre)

module.exports = router