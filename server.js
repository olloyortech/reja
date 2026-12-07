console.log("Web Serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) =>{
    if(err) {
        console.log("ERROR:", err);
    } else {
        user = JSON.parse(data)
    }
});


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

app.post("/create-item", (req, res) =>{
    console.log(req.body);
    res.json({ test: "seccess" });
});

app.get('/author', (req, res) => {
    res.render("author", {user: user});
});

app.get("/", function(req, res){
    res.render("reja");
});




const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
    console.log(`The server is running seccessfully on port: ${PORT}, http://localhost:${PORT}`);
});