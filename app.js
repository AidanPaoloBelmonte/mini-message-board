const express = require("express");
const path = require("node:path");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

const messages = [
  {
    text: "Day is looking very clear today. Might take a bit of a walk.",
    user: "Fredrick",
    added: new Date(),
  },
  {
    text: "It's rather rainy here unfortunately. I think I'll wrap myself in a blanket for today.",
    user: "Bon Bon",
    added: new Date(),
  },
];

app.get("/", (req, res) => {
  res.render("index", { title: "Mini Messageboard", messages: messages });
});

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
});
