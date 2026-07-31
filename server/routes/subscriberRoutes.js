const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  createSubscriber,
} = require("../controllers/subscriberController");


// Create subscriber with files

router.post(
  "/",
  upload.fields([
    {
      name: "passport",
      maxCount: 1,
    },

    {
      name: "idCard",
      maxCount: 1,
    },

    {
      name: "signature",
      maxCount: 1,
    },
  ]),
  createSubscriber
);


module.exports = router;