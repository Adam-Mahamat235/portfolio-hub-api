// middlewares/upload.js
// Rôle : recevoir la photo de profil envoyée en fichier (multer)
// Responsable : Adam
//
// La photo est gardée en mémoire (pas de fichier sur le disque),
// puis le service la transforme en texte base64 pour l'enregistrer dans MongoDB.

const multer = require('multer')

const TYPES_ACCEPTES = ['image/jpeg', 'image/png', 'image/webp']
const EXTENSIONS_ACCEPTEES = /\.(jpe?g|png|webp)$/i

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 1024 * 1024 }, // 1 Mo maximum
  fileFilter: (req, fichier, suite) => {
    if (TYPES_ACCEPTES.includes(fichier.mimetype) || EXTENSIONS_ACCEPTEES.test(fichier.originalname)) {
      suite(null, true)
    } else {
      suite(new Error('Format refusé : envoyez une image JPEG, PNG ou WebP'))
    }
  },
})

// Middleware : lit le fichier du champ "photo" et renvoie 400 si quelque chose ne va pas
const recevoirPhoto = (req, res, next) => {
  upload.single('photo')(req, res, (error) => {
    if (!error) return next()
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).send({ message: "L'image est trop lourde (1 Mo maximum)" })
    }
    if (error.code === 'LIMIT_UNEXPECTED_FILE') {
      return res.status(400).send({ message: 'Le fichier doit être envoyé dans le champ "photo"' })
    }
    res.status(400).send({ message: error.message })
  })
}

module.exports = { recevoirPhoto }
