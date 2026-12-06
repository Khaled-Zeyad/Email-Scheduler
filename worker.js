const { Worker } = require("bullmq");
const sendEmail = require("./mailer");

const worker = new Worker(
  "emails",
  async (job) => {
    await sendEmail(job.data.email, job.data.subject, job.data.message);
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379,
    },
    limiter: {
      max: 1,
      duration: 15000,
    },
  },
);

worker.on("failed", (job, error) => {
  console.log(error.message);
});
