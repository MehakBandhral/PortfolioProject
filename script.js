// Example: Prevent form submission (for now)
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent! (demo)");
  });
  