import mysql from "mysql2";

//create a connection
const db=mysql.createConnection({
    host:"localhost",
    port:3307,
    user:"root",
    password:"",
})
//connect with Mysql
db.connect((err)=>{
    if(err){
        console.log(err);
        
        return err
    }
    console.log("connected to Mysql");
    
})
//create db
db.query("CREATE DATABASE IF NOT EXISTS hobby_survey",(err)=>{
    if(err)throw err
    console.log("db ready");
    
})

//db use
db.query("USE hobby_survey",(err)=>{
    if(err)throw err
})

//create table if not exists
db.query(`
    CREATE TABLE IF NOT EXISTS hobby_table (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100)  NOT NULL,
    email VARCHAR(100)  NOT NULL,
    fav_car VARCHAR(100)  NOT NULL,
    would_you VARCHAR(100)  NOT NULL,
    would_you2 VARCHAR(100)  NOT NULL
    )`,(err)=>{
        if(err) throw err
        console.log("hobby_table table ready");
        
    })
export default db