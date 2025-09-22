require('dotenv/config')
const express = require('express')

const app = express()

const PORT = process.env.PORT || 3000

app.use(express.json())

app.get('/', (req, res) => {
    console.log('getting...');
    res.status(200).json({
        message: 'getting...'
    })
})

app.post('/', (req, res) => {
    console.log('posting...');
    const { val } = req.body;
    res.status(200).json({
        message: 'posting...',
        value: val
    })
})

app.listen(PORT, () => {
    console.log(`listening on port ${PORT}`);
})