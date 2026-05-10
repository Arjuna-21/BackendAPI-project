const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


const pool = new Pool({
    user : "postgres",
    host : "localhost",
    database : "projectDB",
    password : "arjuna21",
    port : 5432
});


app.get("/", async (req, res) => {
    const result = await pool.query("SELECT NOW()");
    res.send(result.rows);
});



app.post("/users", async(req, res) => {
    const {name, age, phone, email } = req.body;
    console.log(req.body);

    await pool.query(
        "INSERT INTO users(name, age, phone, email) VALUES ($1, $2, $3, $4)", 
            [name, age, phone, email]
    );
    res.send("User Added");
})

app.get("/users", async (req, res) =>{
    try {
        const result = await pool.query("SELECT * FROM users");
        res.json(result.rows);
    } catch (error) {
        console.log(error);
        res.status(500).send("Error");
    }
});



// app.put("/users/:id", async (req, res) =>{
//     try {
//         const id = req.params.id;
//         const { name, age } = req.body;
//         await pool.query("UPDATE users SET name = $1, age = $2 WHERE id = $3", [name, age, id]);
//         res.send("User Updated");
//     } catch (error) {
//         console.log(error);
//         res.status(500).send("Error");
//     }
// });

app.put("/users/:id", async (req, res) => {
    try {
        console.log("PUT route hit");
        console.log("Params:", req.params);
        console.log("Body:", req.body);

        const id = req.params.id;
        const { name, age, phone, email } = req.body;

        const result = await pool.query(
            "UPDATE users SET name=$1, age=$2, phone=$3, email=$4 WHERE id=$5",
            [name, age, phone, email, id]
        );

        console.log(result);
        res.send("User Updated");

    } catch (error) {
        console.log("ERROR:", error);
        res.status(500).send("Internal Server Error");
    }
});

app.delete("/users/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await pool.query("DELETE FROM users WHERE id = $1", [id]);
        res.send("User Deleted")
    } catch (error) {
        console.log(error);
        res.status(500).send("Error");
    }
});

app.listen(3090, () => {
    console.log("Server running on 3080");
});
