function sendMail(event) {
    event.preventDefault(); // Prevent form submission

    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        message: document.getElementById("message").value,
    };

    emailjs.send("service_jfuj8j9", "template_bfhhodv", params).then(function(response) {
        alert("Email Sent!!");
        console.log("SUCCESS!", response.status, response.text);
    }, function(error) {
        alert("Failed to send email. Please try again.");
        console.log("FAILED...", error);
    });
}
