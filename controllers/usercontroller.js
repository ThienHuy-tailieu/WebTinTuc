const userModel = require('../models/usermodel');
const md5 = require('js-md5');

const dangky = async (req, res) => {
    if (req.method === "GET") {
        res.render("dangky", { user: {} });
    } else {
        let { passwordAgain, ...newUser } = req.body;
        let isDangky = await userModel.checkEmail(newUser.email);
        if (!isDangky) {
            newUser.password = md5(newUser.password);
            await userModel.addUser(newUser);
        }
        res.redirect("/tintuc/homepage");
    }
}
const dangnhap = async (req, res) => {
    if (req.method === "GET") {
        res.render("dangnhap", { user: { logined: req.session.logined, name: req.session.name } });
    } else {
        let useObj = req.body;
        useObj.password = md5(useObj.password);
        let user = await userModel.checkLogin(useObj);
        if (user) {
            req.session.logined = true;
            req.session.name = user.name;
        }
        res.redirect("/tintuc/homepage");
    }
}

const dangxuat = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log("Lỗi khi đăng xuất:", err);
            return res.status(500).send("Lỗi khi đăng xuất");
        }
        res.redirect('/tintuc/homepage');
    });
};
module.exports = { dangky, dangnhap, dangxuat };