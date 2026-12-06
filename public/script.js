async function sendRequest(endpoint) {
  const emails = document.getElementById("emails").value.split("\n");
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ emails, subject, message }),
  });

  document.getElementById("status").textContent = await response.text();
}

document.getElementById("sendNow").onclick = () => {
  sendRequest("/send");
};

document.getElementById("schedule").onclick = () => {
  sendRequest("/schedule");
};
