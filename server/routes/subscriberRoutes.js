const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  createSubscriber,
  getSubscribers,
} = require("../controllers/subscriberController");


// ==========================
// GET ALL SUBSCRIBERS
// ==========================

router.get("/", getSubscribers);


// ==========================
// CREATE SUBSCRIBER
// ==========================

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