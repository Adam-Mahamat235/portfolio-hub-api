// config/connectdb.js
// Rôle : connexion à MongoDB avec Mongoose
// Responsable : Adam

const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI)
    console.log(`Database connected : ${conn.connection.host}`)
  } catch (error) {
    console.error(`Erreur de connexion à MongoDB : ${error.message}`)
    process.exit(1)
  }
}

module.exports = connectDB
