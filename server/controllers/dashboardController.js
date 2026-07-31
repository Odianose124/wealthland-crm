const Subscriber = require("../models/Subscriber");

const getDashboardStats = async (req, res) => {
  try {
    const totalSubscribers = await Subscriber.countDocuments();

    const pending = await Subscriber.countDocuments({
      status: "Pending",
    });

    const approved = await Subscriber.countDocuments({
      status: "Approved",
    });

    const rejected = await Subscriber.countDocuments({
      status: "Rejected",
    });

    const recentSubscribers = await Subscriber
      .find()
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      stats: {
        totalSubscribers,
        pending,
        approved,
        rejected,
      },
      recentSubscribers,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};