const express = require('express')
const app =express()

app.use(function(req, res, next){
    console.log("Middleware executed")
})

app.get("/", function(req, res){
    res.send("Hello World")
})
app.get("/sam", function(req, res, next){
    res.send("Hello Samm")
})
app.use((err, req, res, next) => {
    console.error(err.stack)
    res.status(500).send('Something broke!')
  })
app.listen(5000)