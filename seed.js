// seed.js
// Rôle : remplir la base avec des données de démonstration
// Responsable : Pape Maguette
//
// Sécurité : seuls les comptes de démo (emails en @ph.test) et leurs données
// sont supprimés puis recréés. Les autres comptes ne sont pas touchés.

const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const connectDB = require('./config/connectdb')
const Utilisateur = require('./models/utilisateur.model')
const Projet = require('./models/projet.model')
const Vue = require('./models/vue.model')
const Favori = require('./models/favori.model')
const Message = require('./models/message.model')

const lancer = async () => {
  await connectDB()

  // 1. Supprimer les anciennes données de démo
  const anciens = await Utilisateur.find({ email: /@ph\.test$/ }).select('_id')
  const ids = anciens.map((u) => u._id)
  await Message.deleteMany({ $or: [{ recruteur: { $in: ids } }, { etudiant: { $in: ids } }] })
  await Favori.deleteMany({ recruteur: { $in: ids } })
  await Vue.deleteMany({ $or: [{ recruteur: { $in: ids } }, { etudiant: { $in: ids } }] })
  await Projet.deleteMany({ etudiant: { $in: ids } })
  await Utilisateur.deleteMany({ _id: { $in: ids } })

  // 2. Comptes (mot de passe de tous : demo123, chiffré avec bcrypt)
  const motDePasse = await bcrypt.hash('demo123', 10)

  const [adam, khady, moussa, awa] = await Utilisateur.insertMany([
    {
      email: 'adam@ph.test', motDePasse, role: 'etudiant', prenom: 'Adam', nom: 'Mahamat Ibrahim',
      titre: 'Développeur web full stack', bio: 'Passionné par les API et les applications web.',
      ville: 'Dakar', competences: ['React', 'Node.js', 'MongoDB'],
      langues: [{ langue: 'Français', niveau: 'Courant' }, { langue: 'Anglais', niveau: 'Intermédiaire' }],
      niveauExperience: 'stage', lienGithub: 'https://github.com/adam-demo',
    },
    {
      email: 'khady@ph.test', motDePasse, role: 'etudiant', prenom: 'Khady', nom: 'Sow',
      titre: 'Développeuse front-end', bio: "J'aime créer des interfaces claires et accessibles.",
      ville: 'Thiès', competences: ['React', 'Tailwind', 'JavaScript'],
      langues: [{ langue: 'Français', niveau: 'Courant' }],
      niveauExperience: 'aucune', lienGithub: 'https://github.com/khady-demo',
    },
    {
      email: 'moussa@ph.test', motDePasse, role: 'etudiant', prenom: 'Moussa', nom: 'Ndiaye',
      titre: 'Développeur mobile', bio: 'Applications Android et Flutter.',
      ville: 'Dakar', competences: ['Flutter', 'Dart', 'Firebase'],
      langues: [{ langue: 'Français', niveau: 'Courant' }, { langue: 'Anglais', niveau: 'Courant' }],
      niveauExperience: 'emploi', lienGithub: 'https://github.com/moussa-demo',
    },
    {
      email: 'awa@ph.test', motDePasse, role: 'etudiant', prenom: 'Awa', nom: 'Diallo',
      titre: 'Data analyst junior', bio: 'Analyse de données et tableaux de bord.',
      ville: 'Saint-Louis', competences: ['Python', 'SQL', 'Power BI'],
      langues: [{ langue: 'Français', niveau: 'Courant' }],
      niveauExperience: 'stage', lienGithub: 'https://github.com/awa-demo',
    },
  ])

  const [recruteur1, recruteur2] = await Utilisateur.insertMany([
    { email: 'recruteur1@ph.test', motDePasse, role: 'recruteur', prenom: 'Ibrahima', nom: 'Fall', entreprise: 'TechSen' },
    { email: 'recruteur2@ph.test', motDePasse, role: 'recruteur', prenom: 'Mariama', nom: 'Ba', entreprise: 'DataAfrica' },
  ])

  // 3. Projets
  const [p1, p2, p3, p4, p5] = await Projet.insertMany([
    {
      titre: 'Portfolio Hub', resume: 'Plateforme étudiants / recruteurs', technologies: ['React', 'Node.js', 'MongoDB'],
      categorie: 'Web', statut: 'en cours', lienGithub: 'https://github.com/adam-demo/portfolio-hub', etudiant: adam._id,
    },
    {
      titre: 'API de gestion de tâches', resume: 'API REST avec authentification JWT', technologies: ['Express', 'MongoDB'],
      categorie: 'API', statut: 'terminé', etudiant: adam._id,
    },
    {
      titre: 'Site vitrine restaurant', resume: 'Site responsive pour un restaurant local', technologies: ['React', 'Tailwind'],
      categorie: 'Web', statut: 'terminé', lienDemo: 'https://demo-restaurant.example.com', etudiant: khady._id,
    },
    {
      titre: 'Application de livraison', resume: 'Application mobile de suivi de livraison', technologies: ['Flutter', 'Firebase'],
      categorie: 'Mobile', statut: 'en cours', etudiant: moussa._id,
    },
    {
      titre: 'Tableau de bord des ventes', resume: 'Analyse des ventes mensuelles', technologies: ['Python', 'Power BI'],
      categorie: 'Data', statut: 'terminé', etudiant: awa._id,
    },
  ])

  // 4. Vues (pour le tableau de bord de l'étudiant)
  await Vue.insertMany([
    { recruteur: recruteur1._id, etudiant: adam._id, projet: null },
    { recruteur: recruteur1._id, etudiant: adam._id, projet: p1._id },
    { recruteur: recruteur2._id, etudiant: adam._id, projet: null },
    { recruteur: recruteur2._id, etudiant: adam._id, projet: p2._id },
    { recruteur: recruteur1._id, etudiant: khady._id, projet: null },
    { recruteur: recruteur1._id, etudiant: khady._id, projet: p3._id },
    { recruteur: recruteur2._id, etudiant: moussa._id, projet: p4._id },
    { recruteur: recruteur2._id, etudiant: awa._id, projet: null },
  ])

  // 5. Favoris
  await Favori.insertMany([
    { recruteur: recruteur1._id, type: 'profil', cible: adam._id },
    { recruteur: recruteur1._id, type: 'projet', cible: p3._id },
    { recruteur: recruteur2._id, type: 'profil', cible: awa._id },
  ])

  // 6. Messages de recrutement
  await Message.insertMany([
    {
      recruteur: recruteur1._id, etudiant: adam._id, type: 'entretien',
      contenu: 'Bonjour Adam, votre profil nous intéresse. Seriez-vous disponible pour un entretien cette semaine ?',
    },
    {
      recruteur: recruteur2._id, etudiant: awa._id, type: 'recrutement',
      contenu: 'Bonjour Awa, nous vous proposons un stage de 3 mois en analyse de données.',
      statut: 'accepté', reponse: 'Avec plaisir, merci pour la proposition.', reponduLe: new Date(),
    },
  ])

  console.log('Données de démo créées : 4 étudiants, 2 recruteurs (mot de passe : demo123)')
  await mongoose.disconnect()
}

lancer().catch((error) => {
  console.error('Erreur du seed :', error)
  process.exit(1)
})