// routes/parcours.routes.js
// Rôle : déclarer les routes : Mon parcours (expériences, formations, certificats) — ajout n°1
// Responsable : Adam
//
// :section = experiences | formations | certificats

const express = require('express')
const { voir, ajouter, modifier, supprimer } = require('../controllers/parcours.controller')
const { authentifier } = require('../middlewares/authentification')
const { exigerRole } = require('../middlewares/roles')

const router = express.Router()

// Toutes ces routes : étudiant connecté uniquement (sinon 401 ou 403)
router.use(authentifier, exigerRole('etudiant'))

router.get('/', voir)
router.post('/:section', ajouter)
router.put('/:section/:id', modifier)
router.delete('/:section/:id', supprimer)

module.exports = router
