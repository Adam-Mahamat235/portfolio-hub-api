// app.js
// Rôle : point d'entrée du serveur Express
// Responsable : Adam

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/connectdb')

// Partie d'Adam (espace étudiant)
const authRoutes = require('./routes/auth.routes')
const projetRoutes = require('./routes/projet.routes')
const profilRoutes = require('./routes/profil.routes')
const parcoursRoutes = require('./routes/parcours.routes')
const vueRoutes = require('./routes/vue.routes')
// Partie de Pape Maguette (espace recruteur)
const etudiantRoutes = require('./routes/etudiant.routes')
const favoriRoutes = require('./routes/favori.routes')
const messageRoutes = require('./routes/message.routes')

const { routeIntrouvable, gererErreurs } = require('./middlewares/erreurs')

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
app.use('/api/etudiants', etudiantRoutes)
app.use('/api/favoris', favoriRoutes)
app.use('/api/messages', messageRoutes)

// Adresse inconnue -> 404, puis gestion centrale des erreurs
app.use(routeIntrouvable)
app.use(gererErreurs)

// Démarrer le serveur après la connexion à la base
const PORT = process.env.PORT || 5000
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`))
})
