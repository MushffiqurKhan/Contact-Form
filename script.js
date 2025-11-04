document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let valid = true;
  document.querySelectorAll(".error").forEach(e => e.style.display = "none");
  document.querySelectorAll("input, textarea").forEach(el => el.classList.remove("error-border"));
  document.getElementById("successMessage").style.display = "none";

  const firstname = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const consent = document.getElementById("consent");
  const query = document.querySelector('input[name="queryType"]:checked');

  if (!firstname.value.trim()) {
    firstname.nextElementSibling.textContent = "This field is required";
    firstname.nextElementSibling.style.display = "block";
    firstname.classList.add("error-border");
    valid = false;
  }

  if (!lastName.value.trim()) {
    lastName.nextElementSibling.textContent = "This field is required";
    lastName.nextElementSibling.style.display = "block";
    lastName.classList.add("error-border");
    valid = false;
  }

  if (!email.value.trim()) {
    email.nextElementSibling.textContent = "This field is required";
    email.nextElementSibling.style.display = "block";
    email.classList.add("error-border");
    valid = false;
  } else if (!email.checkValidity()) {
    email.nextElementSibling.textContent = "Please enter a valid email address";
    email.nextElementSibling.style.display = "block";
    email.classList.add("error-border");
    valid = false;
  }

  if (!query) {
    const queryError = document.querySelector('.query-options').nextElementSibling;
    queryError.textContent = "Please select a query type";
    queryError.style.display = "block";
    valid = false;
  }

  if (!message.value.trim()) {
    message.nextElementSibling.textContent = "This field is required";
    message.nextElementSibling.style.display = "block";
    message.classList.add("error-border");
    valid = false;
  }

  if (!consent.checked) {
    const consentError = consent.closest(".checkbox").querySelector(".error");
    consentError.textContent = "To submit this form, please consent to being contacted";
    consentError.style.display = "block";
    valid = false;
  }

  if (valid) {
    document.getElementById("successMessage").textContent =
      "Thanks for completing the form. We'll be in touch soon!";
    document.getElementById("successMessage").style.display = "block";
    this.reset();
  }
});
