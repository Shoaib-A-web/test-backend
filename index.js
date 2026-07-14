require('dotenv').config()
const express = require('express');  // old style
// import express from "express";       // new style 
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
  res.send('Hello World! shoaib ansari')
})

app.get('/login', (req, res)=> {res.send('<h1>please handel the login file first</h1>')});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})