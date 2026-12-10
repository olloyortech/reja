console.log("Web Serverni boshlash");
const express = require("express");
const app = express();
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) =>{
    if(err) {
        console.log("ERROR:", err);
    } else {
        user = JSON.parse(data)
    }
});

//MongoDB connect
const db = require("./server").db();
const mongodb = require("mongodb");

// 1: Kirish code
app.use(express.static('public')); //public folder userga ochiq,keyincalik css designlar qoshiladi
app.use(express.json());
app.use(express.urlencoded({extended: true}));


// 2: Session

// 3: Views code
// BSR(browserside(clientside)  rendering) traditional usul ejs orqali
// EJS(embedded javascript) - backend ichida html frontend yasab clientga yuboramz
app.set("views", "views"); //views folder yasadik
app.set("view engine", "ejs");

// 4: Routing code

/*app.get("/hello", function (req, res){
    res.end(`<h1 style="color:red">Hello World by Olloyor<h1>`);
});
app.get("/car", function (req, res){
    res.end("<h1>You are in the car section</h1>");
});    */

app.post("/create-item", (req, res) => {
     console.log('user entered /create-item');
    const new_reja = req.body.reja;

    db.collection("plans").insertOne(
        { reja: new_reja },
        (err, data) => {
            console.log(data.ops);
            res.json(data.ops[0]);
});
});

app.post("/delete-item", (req, res) => {
    const id = req.body.id;
    db.collection("plans").deleteOne(
        {_id: new mongodb.ObjectId(id) },
        function (err, data) {
            res.json({ state: "success" });
        }
    );
});

app.post("/edit-item", (req, res) => {
    const data = req.body;
    console.log(data);
    db.collection("plans").findOneAndUpdate(
        { _id: new mongodb.ObjectId(data.id) },
        { $set: { reja: data.new_input } },
        function (err, data) {
            res.json({ state: "success"});
        }
    );
});

app.post("/delete-all", (req, res) => {
    if(req.body.delete_all) {
        db.collection("plans").deleteMany(function () {
            res.json({ state: "hamma rejalar ochirildi"});
        });
    }
});

app.get('/author', (req, res) => {
    res.render("author", {user: user});
});


app.get("/", function(req, res){
    console.log('user entered /');
    db.collection("plans")
    .find()
    .toArray((err, data) =>{
        if (err) {
            console.log(err);
            res.end("something went wrong");
        } else {
            console.log(data);
            res.render("reja", { items: data });
        }
    });
    });

module.exports = app;