const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.get("/test",(req,res)=>{

    res.json({
        message:"Backend Connected Successfully"
    });

});


// IMPORT ROUTES
const userRoutes = require("./routes/users");
const orderRoutes = require("./routes/orders");
const menuRoutes = require("./routes/menu");


// USE ROUTES
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/menu", menuRoutes);


// TEST
app.get("/", (req,res)=>{

    res.send("Server Running");

});


app.listen(5000, ()=>{

    console.log("Server Running On Port 5000");

});