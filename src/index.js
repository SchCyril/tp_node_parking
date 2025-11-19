const express = require("express");
const app = express();


// Routes
const router = require("./routes/router");

// Middleware
app.use(express.json());
app.use('/api', router);

// // CORS
// app.use((req, res, next) => {
//     res.header("Access-Control-Allow-Origin", "*");
//     res.header("Access-Control-Allow-Methods", "PUT, GET, POST, DELETE, OPTIONS");
//     res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
//     next();
// });



app.listen(8080, () => {
    console.log("Serveur à l'écoute !")
});