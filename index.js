// file index.js của project 
const express = require('express'); 
const config = require('./config/config'); 
const app = express(); 
config(app);
const PORT=3000; 
app.listen(PORT,()=>{console.log(`Server is running on port ${PORT}`)});