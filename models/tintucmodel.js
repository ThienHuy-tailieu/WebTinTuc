const db = require('./database');

const getSlides = async () => {
    const slides = await db.query('SELECT * FROM slide');
    return slides;
}
const getAllTheloai = async () => {
    const theloais = await db.query('SELECT * FROM theloai');
    return theloais;
}
const getLoaiTinByTheLoai = async (idTL) => {
    const loaitinByTheLoai = await db.query('SELECT * FROM loaitin WHERE idTheLoai=?', idTL);
    return loaitinByTheLoai;
}

const getTinNoiBatByTheLoai = async (idTL) => {
    let sql = `SELECT tintuc.* from loaitin INNER JOIN tintuc 
    ON loaitin.id = tintuc.idLoaiTin WHERE loaitin.idTheLoai = ? AND NoiBat = 1 
    LIMIT 0,1`;
    const tinNoiBatByTheLoai = await db.query(sql, idTL);
    return tinNoiBatByTheLoai[0];
}
const getTinByLoaiTin = async (idLT) => {
    let sql = `SELECT * from tintuc WHERE idLoaiTin = ?`;
    const tinByLoaiTin = await db.query(sql, idLT);
    return tinByLoaiTin;
}

const getTheLoaiLoaiTin = async (idLT) => {
    let sql = ` SELECT theloai.Ten as TenTL, loaitin.Ten as TenLT from theloai INNER JOIN loaitin
     ON theloai.id = loaitin.idTheLoai WHERE loaitin.id = ? LIMIT 0,1`;
    const theLoaiLoaiTin = await db.query(sql, idLT);
    return theLoaiLoaiTin[0];
}

module.exports={getSlides,getAllTheloai,getLoaiTinByTheLoai,getTinNoiBatByTheLoai,getTinByLoaiTin,getTheLoaiLoaiTin};