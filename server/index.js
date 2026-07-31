const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const subscriberRoutes = require("./routes/subscriberRoutes");


const app = express();


connectDB();


app.use(cors());

app.use(express.json({
  limit: "10mb"
}));


app.use(
  "/api/subscribers",
  subscriberRoutes
);



app.get("/", (req,res)=>{
  res.send("Wealthland CRM API is Live 🚀");
});


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
  console.log(
    `Server running on port ${PORT}`
  );
});