const express = require('express')

const app = express()
const port = 3001

app.use(express.json())
app.use(express.static('public'))

app.use(require('./routes/pages'))
app.use('/api/v1/menu', require('./routes/api/v1/menu'))
app.use('/api/v1/events', require('./routes/api/v1/events'))

app.listen(port, () => console.log(`meow hello world http://localhost:${port}`))
