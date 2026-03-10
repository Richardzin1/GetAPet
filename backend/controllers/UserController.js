const User = require("../models/User");
module.exports = class UserController {
  static registerUser(req, res) {
    const {name, email, password, phone, passwordConfirmation } = req.body
    console.log(name +' ' + email +' ' + password + ' ' + phone)
    console.log(passwordConfirmation)

    res.status(200).json("chegouu")
  }
};
