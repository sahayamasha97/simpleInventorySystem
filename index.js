const express = require("express");
const app = express();
const productRouter= require("./routes/dataRoutes");
app.use(express.json());
app.use(productRouter);



app.listen(8081, ()=>{
    console.log("Inventroy Management System backend server running....");
})