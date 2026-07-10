const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

const themeToggle = document.querySelector('.theme-toggle');
const storedTheme = localStorage.getItem('portfolio-theme');
const rootElement = document.documentElement;

function applyTheme(theme) {
  rootElement.dataset.theme = theme;
  localStorage.setItem('portfolio-theme', theme);
  if (themeToggle) {
    themeToggle.textContent = theme === 'light' ? '☀️' : '🌙';
  }
}

if (storedTheme) {
  applyTheme(storedTheme);
} else {
  applyTheme('dark');
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = rootElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  });
}

const navLinks = document.querySelectorAll('.main-nav a');
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (href === currentPage) {
    link.classList.add('active');
  }
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
if (contactForm && formStatus) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const endpoint = contactForm.dataset.formEndpoint;

    if (!endpoint || endpoint.includes('yourFormId')) {
      formStatus.textContent = 'Contact form is not configured. Replace the endpoint in contact.html before sending messages.';
      formStatus.style.color = '#f87171';
      return;
    }

    formStatus.textContent = 'Sending message...';
    formStatus.style.color = '#38bdf8';

    const formData = new FormData(contactForm);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        },
        mode: 'cors'
      });

      if (response.ok) {
        formStatus.textContent = 'Message delivered successfully. I will reply soon!';
        formStatus.style.color = '#34d399';
        contactForm.reset();
      } else {
        try {
          const result = await response.json();
          const message = result.error || 'Failed to send the message. Please try again later.';
          formStatus.textContent = message;
          formStatus.style.color = '#f87171';
        } catch {
          formStatus.textContent = 'Failed to send the message. Please try again later.';
          formStatus.style.color = '#f87171';
        }
      }
    } catch (error) {
      formStatus.textContent = 'Unable to send the message. Check your connection and try again.';
      formStatus.style.color = '#f87171';
      console.error('Contact form error:', error);
    }
  });
}

const cvUpload = document.getElementById('cvUpload');
const cvUploadStatus = document.getElementById('cvUploadStatus');
if (cvUpload && cvUploadStatus) {
  cvUpload.addEventListener('change', (event) => {
    const selectedFile = event.target.files && event.target.files[0];
    if (selectedFile) {
      cvUploadStatus.textContent = `Selected file: ${selectedFile.name}`;
      cvUploadStatus.style.color = '#38bdf8';
    } else {
      cvUploadStatus.textContent = 'No CV selected yet.';
      cvUploadStatus.style.color = 'var(--primary)';
    }
  });
}

if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('/service-worker.js');
      console.log('Service worker registered successfully.');
    } catch (error) {
      console.warn('Service worker registration failed:', error);
    }
  });
}
