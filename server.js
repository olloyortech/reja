const http = require("http");
const mongodb = require("mongodb");

let db;
 const connectionString =
"mongodb+srv://odilovolloyor2_db_user:Olma2006@cluster0.1zvof1r.mongodb.net/reja?retryWrites=true&w=majority";
mongodb.connect(connectionString, {
   useNewUrlParser: true,
   useUnifiedTopology: true, 
}, (err, client) => {
   if(err) {
    console.log("ERROR on connection MongoDB:", err);
    return;}
   else {
    console.log("MongoDB connection succeed");
    module.exports = client;

    const app = require("./app");
    const server = http.createServer(app);
    let PORT = 3000;
    server.listen(PORT, function () {
    console.log(`The server is running seccessfully on port: ${PORT}, http://localhost:${PORT}`);
     });

   }
});



