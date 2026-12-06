const cron = require("node-cron");
const emailQueue = require("./queue");

let task;

function scheduleEmails(emails, subject, message) {
  // Stop old task if we create new schedule
  if (task) {
    task.stop();
  }

  // * * * * *
  // Minute - Hour - Day - Month - Weekday

  task = cron.schedule("* * * * *", async () => {
    for (const email of emails) {
      await emailQueue.add("sendEmail", {
        email: email,
        subject: subject,
        message: message,
      });
    }

    console.log("Scheduled jobs added to queue");
  });
}

module.exports = scheduleEmails;
