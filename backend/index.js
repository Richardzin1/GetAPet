const express = require("express");
const cors = require("cors");

// init aplication
const app = express();

app.use(cors({credentials:true, origin: "http://localhost:3000"}));
app.use(express.json())

// import route
const UserRouter = require("./routes/UserRouters");
app.use("/users", UserRouter)

app.listen(5000);