// app.js
// Rôle : point d'entrée du serveur Express
// Responsable : Adam

const express = require('express')
const cors = require('cors')
const connectDB = require('./config/connectdb')

const authRoutes = require('./routes/auth.routes')
const projetRoutes = require('./routes/projet.routes')
const etudiantRoutes = require('./routes/etudiant.routes')
const messageRoutes = require('./routes/message.routes')
const favoriRoutes = require('./routes/favori.routes')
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
app.use('/api/etudiants', etudiantRoutes)
app.use('/api/messages', messageRoutes)
app.use('/api/favoris', favoriRoutes)

// Les autres routes seront ajoutées ici au fur et à mesure :
// app.use('/api/profil', require('./routes/profil.routes'))
// app.use('/api/parcours', require('./routes/parcours.routes'))
// app.use('/api/statistiques', require('./routes/vue.routes'))

// Adresse inconnue -> 404, puis gestion centrale des erreurs
app.use(routeIntrouvable)
app.use(gererErreurs)

// Démarrer le serveur après la connexion à la base
const PORT = process.env.PORT || 5000
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`))
})