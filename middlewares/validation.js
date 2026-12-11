// middlewares/validation.js
// Rôle : vérifier les champs obligatoires du corps de la requête
// Responsable : Pape Maguette
//
// Exemple : router.post('/', authentifier, champsObligatoires('type', 'cible'), ajouter)

const champsObligatoires = (...champs) => {
  return (req, res, next) => {
    const corps = req.body || {}
    const manquants = champs.filter((champ) => {
      const valeur = corps[champ]
      return valeur === undefined || valeur === null || String(valeur).trim() === ''
    })

    if (manquants.length > 0) {
      return res.status(400).send({
        message: `Champs obligatoires manquants : ${manquants.join(', ')}`,
      })
    }
    next()
  }
}

module.exports = { champsObligatoires }