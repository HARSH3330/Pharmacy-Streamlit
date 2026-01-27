// Contact form basic handling
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Our technical team will contact you shortly.");
    form.reset();
  });
}
