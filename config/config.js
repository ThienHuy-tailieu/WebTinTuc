// file config.js trong folder config 
const express = require('express');
const session=require('express-session');//Quan ly session
const rootRouter = require('../routes/rootroute');
const config = (app) => {

    //khoi tao session
    app.use(session({
        secret:'Lop C23 sang',
        resave:false,
        saveUninitialized:false
    }));

    app.set('view engine', 'ejs');
    app.set('views', './views');

    app.use(express.static('./public'));

    app.use(express.urlencoded({ extended: true }));
    app.use('/', rootRouter);
}
module.exports = config;