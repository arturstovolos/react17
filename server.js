import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()
const PORT = 5000

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataFile = path.join(__dirname, 'data.json')

app.use(express.json())

app.post('/api/data', (req, res) => {
  const postData = req.body
  console.log('Отримано дані від клієнта:', postData)

  try {
    let allData = []

    if (fs.existsSync(dataFile)) {
      const fileContent = fs.readFileSync(dataFile, 'utf-8')
      if (fileContent.trim()) {
        allData = JSON.parse(fileContent)
      }
    }

    allData.push(postData)

    fs.writeFileSync(dataFile, JSON.stringify(allData, null, 2), 'utf-8')

    res.json({ message: 'Дані успішно отримано та збережено на сервері!' })
  } catch (error) {
    console.error('Помилка збереження даних:', error)
    res.status(500).json({ message: 'Помилка збереження даних на сервері' })
  }
})

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`)
})
