const express = require('express')
//read .env file
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const morgan = require('morgan')
const app = express()

const Fruit = require('./models/fruit.js')

//Connect to MongoDB - Mongoose/monodb connection
mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on('connected', () => {
    console.log(`Connected to MongoDB ${mongoose.connection.name} 🥭`)
})

app.use(morgan('dev'))
//Middleware
app.use(express.urlencoded({ extended: false}))
app.use(express.static('public'))

app.get('/', (req,res) => {
    // res.send('Our Fruits app is running! 🐒')
    res.render('home.ejs')
})

app.get('/fruits/new', (req, res) => {
    res.render('fruits/new.ejs')  
})

app.get('/fruits', async (req, res) => {

    const allFrutis = await Fruit.find({})
    console.log(allFrutis)

    res.render('fruits/index.ejs', {
        fruits: allFrutis
    })
})

app.post('/fruits', async (req, res) => {

    if(req.body.isReadyToEat === 'on') {
        req.body.isReadyToEat = true
    } else {
        req.body.isReadyToEat = false
    }

    const createdFruit = await Fruit.create(req.body)
    console.log(createdFruit)
    res.redirect('fruits')
})

app.get('/fruits/:fruitId' , async (req, res) => {
    const foundFruit = await Fruit.findById(req.params.fruitId)
    console.log('foundFruit: ', foundFruit)
    res.render('fruits/show.ejs', {
        fruit: foundFruit    
    })
})

app.listen(3000, () => {
    console.log('Listening on port 3000')
})