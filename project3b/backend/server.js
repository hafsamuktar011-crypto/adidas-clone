import express from "express"
import cors from "cors"
import db from "./db.js"
import axios from "axios"



const app=express()
app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST","DELETE","PUT"]
}))
app.use(express.json())


app.post('/complete',(req,res)=>{
   const { name, email, fav_car, would_you, would_you2 } = req.body;
  // console.log(req.body);
    const sql = `
INSERT INTO hobby_table
(name, email, fav_car, would_you, would_you2)
VALUES (?, ?, ?, ?, ?)
`;

db.query(
  sql,
  [name, email, fav_car, would_you, would_you2],
  (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Saved successfully",
      id: result.insertId
    });
  }
);
    
})
// GET all user
app.get('/get/hobby', (req, res) => {
  db.query("SELECT * FROM hobby_table", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// DELETE user
app.delete('/delete/:id', (req, res) => {
  db.query("DELETE FROM hobby_table WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Student deleted!" });
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));