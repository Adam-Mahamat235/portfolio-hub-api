// routes/profil.routes.js
// Rôle : déclarer les routes : profil et portfolio de l'étudiant connecté (+ photo, ajout n°1)
// Responsable : Adam

const express = require('express')
const { voir, modifier, changerPhoto, retirerPhoto, changerMotDePasse } = require('../controllers/profil.controller')
const { authentifier } = require('../middlewares/authentification')
const { exigerRole } = require('../middlewares/roles')
const { recevoirPhoto } = require('../middlewares/upload')

const router = express.Router()

// Toutes ces routes : utilisateur connecté (sinon 401)
router.use(authentifier)

router.get('/', exigerRole('etudiant'), voir)
router.put('/', exigerRole('etudiant'), modifier)
router.put('/photo', exigerRole('etudiant'), recevoirPhoto, changerPhoto)
router.delete('/photo', exigerRole('etudiant'), retirerPhoto)
router.put('/mot-de-passe', changerMotDePasse) // étudiant ou recruteur

module.exports = router
