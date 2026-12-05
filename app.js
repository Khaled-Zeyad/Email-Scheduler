const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Email Scheduler is running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
