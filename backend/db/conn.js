const mongoose = require("mongoose");

// create function connect database
const main = async () => {
  await mongoose.connect("mongodb://localhost:27017/getApet2");
  console.log("Conectado com sucesso")
};

main().catch((err) => console.log(err));

module.exports = mongoose;