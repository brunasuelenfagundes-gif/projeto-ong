import express from 'express'

const app = express()
const port = 3000

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'API da ONG funcionando!',
    data: new Date().toLocaleString('pt-BR')
  })
})

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`)
})
