// Global scope variable
let registrationCount = 0;

// Function with parameter + return value
function validateEmail(email) {
  return email.includes("@"); // returns true or false
}

// Function to trigger heading animation
function triggerHeadingAnimation() {
  const heading = document.querySelector("h1");
  heading.classList.add("glow");

  // Remove animation after 1.5s
  setTimeout(() => {
    heading.classList.remove("glow");
  }, 1500);
}

// Function to increase global count (scope example)
function increaseCount() {
  let localMessage = "✔ Local scope: Count updated"; // local scope
  registrationCount++;
  console.log(localMessage, "| Total registrations so far:", registrationCount);
}

// Form submit event
document.getElementById("registrationForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop page reload

  let errors = [];

  // Collect values
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const ticket = document.getElementById("ticket").value;

  // Validate inputs
  if (name === "") errors.push("Name is required.");
  if (!validateEmail(email)) errors.push("Valid email required."); //using return value
  if (ticket === "") errors.push("Please select a ticket type.");

  // Show results
  const message = document.getElementById("formMessage");

  if (errors.length > 0) {
    message.style.color = "red";
    message.textContent = errors.join(" ");
  } else {
    message.style.color = "lightgreen";
    message.textContent = "Registration successful!";

    // Pop-up
    alert("Thank you for registering for Tech Innovators Conference 2025!");

    // Increase global count
    increaseCount();

    // Trigger heading animation
    triggerHeadingAnimation();

    // Reset form
    document.getElementById("registrationForm").reset();
  }
});