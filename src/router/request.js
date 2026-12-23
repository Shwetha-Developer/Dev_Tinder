const express = require("express");
const { userAuth } = require("../middleware/auth");
const requestRouter = express.Router();

requestRouter.post("/sendRequestUser", userAuth, async (req, res) => {
  try {
    const user = req.user;
    // Implement the logic to send a request from fromUserId to toUserId
    res.send(user.firstName + " sent a request successfully");
  } catch (err) {
    res.status(500).send("Error:" + err.message);
  }
});

module.exports = requestRouter;