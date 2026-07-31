const Subscriber = require("../models/Subscriber");
const cloudinary = require("../config/cloudinary");


// Create Subscriber

const createSubscriber = async (req, res) => {

  try {


    const files = req.files;


    // Receive main form data from FormData

    const subscriberData = JSON.parse(
      req.body.data
    );


    /*
      Passport Upload
      (Handled by multer + Cloudinary storage)
    */

    if (files?.passport) {

      subscriberData.identification.passport =
        files.passport[0].path;

    }



    /*
      ID Card Upload
      (Handled by multer + Cloudinary storage)
    */

    if (files?.idCard) {

      subscriberData.identification.idCard =
        files.idCard[0].path;

    }



    /*
      Signature Upload
      SignaturePad sends base64 image,
      so we upload it manually to Cloudinary
    */

    if (
      subscriberData.signature &&
      subscriberData.signature.startsWith(
        "data:image"
      )
    ) {


      const signatureUpload =
        await cloudinary.uploader.upload(
          subscriberData.signature,
          {
            folder: "wealthland-crm/signatures",
          }
        );


      subscriberData.signature =
        signatureUpload.secure_url;

    }



    const subscriber =
      await Subscriber.create(
        subscriberData
      );



    res.status(201).json({

      success: true,

      message:
        "Subscription submitted successfully",

      data: subscriber,

    });



  } catch (error) {


    console.log(
      "SUBSCRIBER ERROR:",
      error
    );


    res.status(500).json({

      success: false,

      message:
        error.message,

    });


  }

};



module.exports = {
  createSubscriber,
};