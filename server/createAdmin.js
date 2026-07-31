require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Admin = require("./models/Admin");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const existingAdmin = await Admin.findOne({
      email: "emmanuel.oseghale80@gmail.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists.");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("@Emma124", 10);

    await Admin.create({
      fullName: "Odianose Oseghale",
      email: "emmanuel.oseghale80@gmail.com",
      password: hashedPassword,
      role: "Super Admin",
    });

    console.log("✅ Super Admin created successfully.");

    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();