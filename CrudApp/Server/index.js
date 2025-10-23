
const express = require("express");
const users = require('./Sample.json');
const fs = require("fs");

const app = express();

app.use(express.json());
const port = 8000;


const cors = require("cors");

// Enable CORS for your React dev server
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
}));

app.get("/users", (req, res) => {
    return res.json(users);
})

app.delete("/users/:id", (req, res) => {
    let id = Number(req.params.id);
    let filteredUser = users.filter((user) => user.id !== id);
    fs.writeFile("./Sample.json", JSON.stringify(filteredUser), (err, data) => {
        return res.json(filteredUser);
    })

})

app.post("/users", (req, res) => {
    let { name, age, city } = req.body;
    if (!name || !age || !city) {
        res.status(400).send({ message: "All fields Required" })
    }

    let id = Date.now();
    users.push({ id, name, age, city });
    fs.writeFile("./Sample.json", JSON.stringify(users), (err, data) => {
        return res.json({ message: "user detail added success" });
    })



})
app.patch("/users/:id", (req, res) => {
    let id=Number(req.params.id);
    let { name, age, city } = req.body;
    if (!name || !age || !city) {
        res.status(400).send({ message: "All fields Required" })
    }

    let index=users.findIndex((user)=>user.id===id);
    users.splice(index,1,{...req.body});
    
    fs.writeFile("./Sample.json", JSON.stringify(users), (err, data) => {
        return res.json({ message: "user detail updated successfully" });
    })



})


app.listen(port, (err) => {
    console.log(`App is running at ${port}`);
});