const express = require('express')
const mongoose = require('mongoose')
const app = express()
const productRoute = require('./routes/product.route')
const Product = require('./models/product.model');

//middleware
app.use(express.json());
app.use(express.urlencoded({extended: false}));

//routes
app.use("/api/products", productRoute);

app.get('/', (req, res)=>{
    res.send("Hello this is from node API");
})

mongoose.connect("mongodb+srv://saikrishnapolukonda_db_user:TwiVtKu8nC98MVPp@cluster0.uizg2tr.mongodb.net/?appName=Cluster0")
.then(()=>{ //if it is connected
    console.log("connected to database");
    app.listen(3000, ()=>{
    console.log('server is running on port 3000');
    })
})
.catch(()=>{ // if it is not connected
    console.log("connection failed")
})

