const express = require('express');
const tintucController = require('../controllers/tintuccontroller');
const tintucRouter = express.Router();
tintucRouter.get('/homepage', tintucController.homepage);
tintucRouter.get("/loaitin/:idlt", tintucController.loaitin);
tintucRouter.get('/gioithieu',tintucController.gioithieu);
tintucRouter.get('/lienhe',tintucController.lienhe);
tintucRouter.get("/chitiet", (req, res) => { res.end("Them khoa hoc") });
module.exports = tintucRouter;