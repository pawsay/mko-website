// Set current copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close mobile menu when a navigation link is clicked
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Video showcase modal controls
const playVideoBtn = document.getElementById('playVideoBtn');
const videoModal = document.getElementById('videoModal');
const closeModalBtn = document.getElementById('closeModalBtn');

playVideoBtn.addEventListener('click', () => {
  videoModal.classList.add('open');
  videoModal.setAttribute('aria-hidden', 'false');
});

closeModalBtn.addEventListener('click', () => {
  videoModal.classList.remove('open');
  videoModal.setAttribute('aria-hidden', 'true');
});

videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal) {
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
  }
});

// Newsletter form submission feedback
const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterStatus = document.getElementById('newsletterStatus');

newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = newsletterEmail.value.trim();
  if (!email) return;
  newsletterStatus.textContent = `Thanks for subscribing to MKO updates (${email}).`;
  newsletterForm.reset();
});