const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(morgan('dev'))
//Middleware
app.use(express.urlencoded({ extended: false}))
app.use(express.static('public'))

const fruits = []

app.get('/', (req,res) => {
    // res.send('Our Fruits app is running! 🐒')
    res.render('home.ejs')
})

app.get('/fruits/new', (req, res) => {
    res.render('fruits/new.ejs')  
})

app.get('/fruits', (req, res) => {
    res.render('fruits/index.ejs', {
        fruits: fruits
    })
})

app.post('/fruits', (req, res) => {

    if(req.body.isReadyToEat === 'on') {
        req.body.isReadyToEat = true
    } else {
        req.body.isReadyToEat = false
    }
    //Add ot fruit object to array 
    fruits.push(req.body)
    console.log(fruits)
    // res.send('Fruit added!')
    // 
    res.redirect('fruits')
})

app.listen(3000, () => {
    console.log('Listening on port 3000')
})