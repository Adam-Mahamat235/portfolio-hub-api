// app.js
// Rôle : point d'entrée du serveur Express
// Responsable : Adam

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/connectdb')

const authRoutes = require('./routes/auth.routes')
const projetRoutes = require('./routes/projet.routes')
const profilRoutes = require('./routes/profil.routes')
const parcoursRoutes = require('./routes/parcours.routes')
const vueRoutes = require('./routes/vue.routes')

const app = express()

// Middlewares globaux
app.use(cors())
app.use(express.json())

// Vérifier que l'API répond
app.get('/api', (req, res) => {
  res.send({ message: 'API Portfolio Hub en marche' })
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/projets', projetRoutes)
app.use('/api/profil', profilRoutes)
app.use('/api/parcours', parcoursRoutes)
app.use('/api/statistiques', vueRoutes)
// Les autres routes seront ajoutées ici au fur et à mesure :
// app.use('/api/etudiants', require('./routes/etudiant.routes'))
// app.use('/api/favoris', require('./routes/favori.routes'))
// app.use('/api/messages', require('./routes/message.routes'))

// Adresse inconnue -> 404
// (sera remplacé par middlewares/erreurs.js de Pape Maguette quand il sera prêt)
app.use((req, res) => {
  res.status(404).send({ message: `Route introuvable : ${req.method} ${req.originalUrl}` })
})

// Erreurs non prévues (ex : JSON mal écrit dans Postman -> 400)
app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).send({ message: 'Le corps de la requête n\'est pas un JSON valide' })
  }
  console.error(error)
  res.status(500).send({ message: 'Erreur du serveur' })
})

// Démarrer le serveur après la connexion à la base
const PORT = process.env.PORT || 5000
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`))
})
