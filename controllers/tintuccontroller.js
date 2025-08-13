const tintucModel = require('../models/tintucmodel');

const homepage = async (req, res) => {
    let slides = await tintucModel.getSlides();
    let theloais = await tintucModel.getAllTheloai();
    let listObj = [];
    for (const theloai of theloais) {
        let loaitinByTheLoai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaitinByTheLoai.length > 0) {
            let tinNoiBatByTheLoai = await tintucModel.getTinNoiBatByTheLoai(theloai.id);
            listObj.push({ theloai, loaitins: loaitinByTheLoai, tinNoiBat: tinNoiBatByTheLoai });
        }
    }
    let user = { logined: req.session.logined, name: req.session.name }
    res.render('index', { listObj, slides, user });
}

const loaitin = async (req, res) => {
    let idLT = req.params.idlt;
    let tinByLoaiTin = await tintucModel.getTinByLoaiTin(idLT);
    let theLoaiLoaiTin = await tintucModel.getTheLoaiLoaiTin(idLT);

    let theloais = await tintucModel.getAllTheloai();
    let listObj = [];
    for (const theloai of theloais) {
        let loaitinByTheLoai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaitinByTheLoai.length > 0) {
            listObj.push({ theloai, loaitins: loaitinByTheLoai });
        }
    }
    let user = { logined: req.session.logined, name: req.session.name }
    res.render('loaitin', { listObj, tins: tinByLoaiTin, breadcrumb: theLoaiLoaiTin, user });
}

const gioithieu = async (req, res) => {
    let slides = await tintucModel.getSlides();
    let theloais = await tintucModel.getAllTheloai();
    let listObj = [];

    for (const theloai of theloais) {
        let loaitinByTheLoai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaitinByTheLoai.length > 0) {
            listObj.push({ theloai, loaitins: loaitinByTheLoai });
        }
    }
    let user = { logined: req.session.logined, name: req.session.name }
    res.render('gioithieu', { listObj, slides, user });
}
const lienhe = async (req, res) => {
    let slides = await tintucModel.getSlides();
    let theloais = await tintucModel.getAllTheloai();
    let listObj = [];

    for (const theloai of theloais) {
        let loaitinByTheLoai = await tintucModel.getLoaiTinByTheLoai(theloai.id);
        if (loaitinByTheLoai.length > 0) {
            listObj.push({ theloai, loaitins: loaitinByTheLoai });
        }
    }
    let user = { logined: req.session.logined, name: req.session.name }
    res.render('lienhe', { listObj, slides, user });
}
module.exports = { homepage, loaitin, gioithieu, lienhe };