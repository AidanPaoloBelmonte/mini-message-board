const { Router } = require("express");

const newPostRouter = Router();

newPostRouter.get("/", (req, res) => {
  res.render("form");
});

module.exports = newPostRouter;
