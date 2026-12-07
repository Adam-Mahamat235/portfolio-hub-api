// routes/projet.routes.js
// Rôle : déclarer les routes : projets de l'étudiant connecté
// Responsable : Adam

const express = require('express')
const { creer, mesProjets, detail, modifier, supprimer } = require('../controllers/projet.controller')
const { authentifier } = require('../middlewares/authentification')
const { exigerRole } = require('../middlewares/roles')

const router = express.Router()

// Toutes ces routes : étudiant connecté uniquement (sinon 401 ou 403)
router.use(authentifier, exigerRole('etudiant'))

router.post('/', creer)
router.get('/', mesProjets)
router.get('/:id', detail)
router.put('/:id', modifier)
router.delete('/:id', supprimer)

module.exports = router
