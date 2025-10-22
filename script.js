// Contact form handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent form from submitting normally

  // Collect form data
  const data = {
    name: this.name.value.trim(),
    email: this.email.value.trim(),
    phone: this.phone.value.trim(),
    message: this.message.value.trim()
  };

  // Log data to console (optional for debugging)
  console.log("Form Submitted:", data);

  // Show confirmation message
  alert("Thank you, " + data.name + "! Your message has been sent.");
});