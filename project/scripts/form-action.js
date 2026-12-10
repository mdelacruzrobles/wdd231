const params = new URLSearchParams(window.location.search);
const details = document.querySelector("#submission-details");
const name = params.get("name");
const email = params.get("email");
const type = params.get("type");
const message = params.get("message");
if (name && email && type && message && details) {
    details.innerHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Feedback Type:</strong> ${type}</p>
        <p><strong>Message:</strong> ${message}</p>
    `;
} else if (details) {
    details.innerHTML = `
        <p>No feedback information was found.</p>
        <p>Please return to the feedback page and submit the form.</p>
    `;
}
