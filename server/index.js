const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const subscriberRoutes = require("./routes/subscriberRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

const authRoutes = require("./routes/authRoutes");


connectDB();


app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://wealthland-crm-client.vercel.app",
    ],
    credentials: true,
  })
);

app.use(express.json({
  limit: "10mb"
}));


app.use(
  "/api/subscribers",
  subscriberRoutes
);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/auth", authRoutes);



app.get("/", (req,res)=>{
  res.send("Wealthland CRM API is Live 🚀");
});


const PORT = process.env.PORT || 5000;


app.listen(PORT,()=>{
  console.log(
    `Server running on port ${PORT}`
  );
});