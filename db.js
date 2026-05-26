const mysql = require("mysql2");

const db = mysql.createConnection({

    host: "localhost",
    user: "root",
    password: "",
    database: "canteen_db"

});

db.connect((err)=>{

    if(err){
        console.log("Database Error");
    }
    else{
        console.log("MySQL Connected");
    }

});

module.exports = db;