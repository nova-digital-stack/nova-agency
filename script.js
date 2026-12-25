
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    alert("Thanks! This is a demo form. Message sending will be connected later.");

    this.reset();
});
