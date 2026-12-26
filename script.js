// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Close menu when a link is clicked
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

// Form handler - opens email with the quote request details
function handleSubmit(event) {
  event.preventDefault();
  
  const form = event.target;
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const email = form.email.value.trim();
  const details = form.details.value.trim();

  const subject = encodeURIComponent("Quote Request - Great Lakes Clearout");
  const body = encodeURIComponent(
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Email: ${email || "Not provided"}\n\n` +
    `Details:\n${details}`
  );

  // Opens the user's email app with your address pre-filled
  window.location.href = `mailto:GreatLakesClearouts@gmail.com?subject=${subject}&body=${body}`;
}
