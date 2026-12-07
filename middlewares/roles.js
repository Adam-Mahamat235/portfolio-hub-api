// middlewares/roles.js
// Rôle : autoriser seulement certains rôles sur une route
// Responsable : Adam
//
// Exemple : router.get('/', authentifier, exigerRole('etudiant'), mesProjets)

const exigerRole = (...roles) => {
  return (req, res, next) => {
    if (!req.utilisateur || !roles.includes(req.utilisateur.role)) {
      return res.status(403).send({ message: "Accès refusé : vous n'avez pas le bon rôle" })
    }
    next()
  }
}

module.exports = { exigerRole }
