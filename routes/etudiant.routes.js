// routes/etudiant.routes.js
// Rôle : déclarer les routes : consultation et recherche des profils par le recruteur
// Responsable : Pape Maguette

const express = require('express')
const { rechercher, voirProfil, projetsDe, detailProjet } = require('../controllers/etudiant.controller')
const { authentifier } = require('../middlewares/authentification')
const { exigerRole } = require('../middlewares/roles')

const router = express.Router()

// Toutes ces routes : recruteur connecté uniquement (sinon 401 ou 403)
router.use(authentifier, exigerRole('recruteur'))

router.get('/', rechercher)
router.get('/:id', voirProfil)
router.get('/:id/projets', projetsDe)
router.get('/:id/projets/:projetId', detailProjet)

module.exports = router