document
.getElementById("contactForm")
.addEventListener("submit", function(event){

event.preventDefault();

document.getElementById("successMessage").innerHTML =
"Thank you! Your message has been sent successfully.";

this.reset();

});
