// Handle contact form submission

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  let name = document.getElementById("name").value.trim();

  let email = document.getElementById("email").value.trim();

  let message = document.getElementById("message").value.trim();

  if (name && email && message) {

    document.getElementById("responseMsg").textContent = "Thank you, " + name + "! Your message has been sent.";

    document.getElementById("contactForm").reset();

  } else {

    document.getElementById("responseMsg").textContent = "Please fill all fields!";

    document.getElementById("responseMsg").style.color = "red";

  }

});