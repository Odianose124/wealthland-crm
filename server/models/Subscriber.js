const mongoose = require("mongoose");


const SubscriberSchema = new mongoose.Schema(
  {

    property: {

      estate: {
        type: String,
        required: true,
      },

      plotType: String,

      plotSize: String,

      plots: {
        type: Number,
        default: 1,
      },

      payment: String,

      paymentPlan: String,

    },


    personal: {

      title: String,

      surname: String,

      firstName: String,

      otherName: String,

      gender: String,

      dob: String,

      maritalStatus: String,

      occupation: String,

      nationality: String,

      stateOfOrigin: String,

      address: String,

      phone: String,

      email: String,

    },


    nextOfKin: {

      fullName: String,

      relationship: String,

      phone: String,

      email: String,

      address: String,

      occupation: String,

    },


    identification: {

      idType: String,

      idNumber: String,

      passport: String,

      idCard: String,

    },


    signature: String,


    status: {

      type: String,

      default: "Pending",

    },


  },

  {
    timestamps: true,
  }

);


module.exports = mongoose.model(
  "Subscriber",
  SubscriberSchema
);