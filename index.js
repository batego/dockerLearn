import express from 'express'
import mongoose from 'mongoose'

const Animal = mongoose.model('Animal', new mongoose.Schema({
  tipo: String,
  estado: String,
}))

const app = express()
const mongoUrl = 'mongodb://nico:password@monguito:27017/miapp?authSource=admin'

try {
  await mongoose.connect(mongoUrl)
  console.log('MongoDB conectado')
} catch (error) {
  console.error('Error conectando a MongoDB:', error.message)
  process.exit(1)
}

app.get('/', async (_req, res) => {
  console.log('listando... chanchitos...')
  const animales = await Animal.find();
  return res.send(animales)
})
app.get('/crear', async (_req, res) => {
  console.log('creando...')
  await Animal.create({ tipo: 'Chanchito', estado: 'Feliz' })
  return res.send('ok')
})

app.listen(3000, () => console.log('listening...'))
