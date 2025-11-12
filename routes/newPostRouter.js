const { Router } = require("express");

const newPostRouter = Router();

newPostRouter.get("/", (req, res) => {
  res.render("form");
});
newPostRouter.post("/", (req, res) => {
  res.send("Form Data Received");
});

module.exports = newPostRouter;
