// services/parcours.service.js
// Rôle : logique métier : Mon parcours (expériences, formations, certificats) — ajout n°1
// Responsable : Adam

const mongoose = require('mongoose')
const Utilisateur = require('../models/utilisateur.model')

// Créer une erreur avec un code HTTP
// (sera remplacé par utils/erreur.js de Pape Maguette quand il sera prêt)
const erreur = (statut, message) => {
  const e = new Error(message)
  e.statut = statut
  return e
}

// Les 3 sections du parcours et les champs autorisés dans chacune
const SECTIONS = {
  experiences: ['poste', 'entreprise', 'type', 'ville', 'debut', 'fin', 'description'],
  formations: ['diplome', 'etablissement', 'debut', 'fin'],
  certificats: ['nom', 'organisme', 'date', 'lien'],
}

const verifierSection = (section) => {
  if (!SECTIONS[section]) {
    throw erreur(400, 'Section inconnue : utilisez experiences, formations ou certificats')
  }
}

// Garder seulement les champs autorisés de la section
const nettoyer = (section, donnees) => {
  const propre = {}
  SECTIONS[section].forEach((champ) => {
    if (donnees[champ] !== undefined) propre[champ] = donnees[champ]
  })
  return propre
}

// La fin ne peut pas être avant le début (format "2025" ou "2025-06")
const verifierDates = (element) => {
  if (element.debut && element.fin && String(element.fin) < String(element.debut)) {
    throw erreur(400, 'La date de fin doit être après la date de début')
  }
}

const trouverUtilisateur = async (id) => {
  const utilisateur = await Utilisateur.findById(id)
  if (!utilisateur) {
    throw erreur(404, 'Utilisateur introuvable')
  }
  return utilisateur
}

const trouverElement = (utilisateur, section, elementId) => {
  const element = mongoose.isValidObjectId(elementId) ? utilisateur[section].id(elementId) : null
  if (!element) {
    throw erreur(404, 'Élément du parcours introuvable')
  }
  return element
}

// GET /api/parcours
const voir = async (id) => {
  const utilisateur = await trouverUtilisateur(id)
  return {
    niveauExperience: utilisateur.niveauExperience,
    experiences: utilisateur.experiences,
    formations: utilisateur.formations,
    certificats: utilisateur.certificats,
  }
}

// POST /api/parcours/:section
const ajouter = async (id, section, donnees) => {
  verifierSection(section)
  const propre = nettoyer(section, donnees)
  verifierDates(propre)
  const utilisateur = await trouverUtilisateur(id)
  utilisateur[section].push(propre)
  await utilisateur.save() // save() vérifie les champs obligatoires (poste, diplome, nom)
  return utilisateur[section][utilisateur[section].length - 1]
}

// PUT /api/parcours/:section/:elementId
const modifier = async (id, section, elementId, donnees) => {
  verifierSection(section)
  const utilisateur = await trouverUtilisateur(id)
  const element = trouverElement(utilisateur, section, elementId)
  element.set(nettoyer(section, donnees))
  verifierDates(element)
  await utilisateur.save()
  return element
}

// DELETE /api/parcours/:section/:elementId
const supprimer = async (id, section, elementId) => {
  verifierSection(section)
  const utilisateur = await trouverUtilisateur(id)
  const element = trouverElement(utilisateur, section, elementId)
  element.deleteOne()
  await utilisateur.save()
}

module.exports = { voir, ajouter, modifier, supprimer }
