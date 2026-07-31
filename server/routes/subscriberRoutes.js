const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  createSubscriber,
  getSubscribers,
  getSubscriber,
} = require("../controllers/subscriberController");


// ==========================
// GET ALL SUBSCRIBERS
// ==========================

router.get("/", getSubscribers);
router.get("/:id", getSubscriber);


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