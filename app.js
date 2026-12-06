const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public"));
const emailQueue = require("./queue");
const scheduleEmails = require("./scheduler");

app.post("/send", async (req, res) => {
  const emails = req.body.emails;
  const subject = req.body.subject;
  const message = req.body.message;

  try {
    for (const email of emails) {
      await emailQueue.add("sendEmail", {
        email: email,
        subject: subject,
        message: message,
      });
    }
    res.status(202).send("Emails added to queue");
  } catch (error) {
    console.log(error);
    res.status(500).send("Failed to add jobs");
  }
});

app.post("/schedule", (req, res) => {
  const emails = req.body.emails;
  const subject = req.body.subject;
  const message = req.body.message;

  scheduleEmails(emails, subject, message);

  res.status(202).send("Emails scheduled");
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
