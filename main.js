const WHATSAPP_NUMBER = '+254 711 113 430';

const CONTACT_DETAILS = {
  phone: '',
  email: 'info@carrygo.co.ke',
  location: '',
};

const header = document.querySelector('#site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const mobileNavigation = window.matchMedia('(max-width: 850px)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.toggleAttribute('data-open', open);
}

menuButton.addEventListener('click', () => setMenu(!navigation.hasAttribute('data-open')));

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.hasAttribute('data-open')) {
    setMenu(false);
    menuButton.focus();
  }
});

function closeMenuOutside(event) {
  if (navigation.hasAttribute('data-open') && !header.contains(event.target)) setMenu(false);
}

document.addEventListener('click', closeMenuOutside);
document.addEventListener('focusin', closeMenuOutside);
mobileNavigation.addEventListener('change', () => setMenu(false));
menuButton.hidden = false;
header.setAttribute('data-nav-ready', '');

const navLinks = [...navigation.querySelectorAll('a:not(.button)')];
const navSections = ['home', 'about', 'services', 'why', 'process', 'quote', 'contact']
  .map((id) => document.getElementById(id));
let navigationFrame = null;

function updateActiveLink() {
  const cutoff = header.getBoundingClientRect().bottom + 45;
  let activeSection = navSections[0];

  for (const section of navSections) {
    if (section.getBoundingClientRect().top > cutoff) break;
    activeSection = section;
  }

  for (const link of navLinks) {
    if (link.hash === `#${activeSection.id}`) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  navigationFrame = null;
}

function queueNavigationUpdate() {
  if (navigationFrame === null) navigationFrame = window.requestAnimationFrame(updateActiveLink);
}

window.addEventListener('scroll', queueNavigationUpdate, { passive: true });
window.addEventListener('resize', queueNavigationUpdate);
window.addEventListener('pageshow', queueNavigationUpdate);
queueNavigationUpdate();

const quoteForm = document.querySelector('#quote-form');
const fields = [...quoteForm.querySelectorAll('[required]')];
const serviceField = document.querySelector('#service');
const formStatus = document.querySelector('#form-status');
const missingMessages = {
  'full-name': 'Enter your full name.',
  email: 'Enter your email address.',
  phone: 'Enter your phone number.',
  service: 'Select the service you need.',
  origin: 'Enter the shipment origin.',
  destination: 'Enter the shipment destination.',
  cargo: 'Add a brief description of your cargo.',
};
let validationAttempted = false;

function fieldError(field) {
  const value = field.value.trim();
  if (!value) return missingMessages[field.id];
  if (field.id === 'email' && field.validity.typeMismatch) return 'Enter a valid email address.';
  if (field.id === 'phone') {
    const digits = value.replace(/\D/g, '');
    if (!/^\+?[\d\s().-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
      return 'Enter a valid phone number with 7–15 digits.';
    }
  }
  return '';
}

function validateField(field) {
  const message = fieldError(field);
  const feedback = document.getElementById(`${field.id}-error`);
  feedback.textContent = message;
  feedback.hidden = !message;

  if (message) {
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', feedback.id);
  } else {
    field.removeAttribute('aria-invalid');
    field.removeAttribute('aria-describedby');
  }

  return !message;
}

function handleFieldChange(event) {
  formStatus.textContent = '';
  if (validationAttempted && fields.includes(event.target)) validateField(event.target);
}

quoteForm.addEventListener('input', handleFieldChange);
quoteForm.addEventListener('change', handleFieldChange);
quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';
  validationAttempted = true;
  const invalidFields = fields.filter((field) => !validateField(field));

  if (invalidFields.length) {
    invalidFields[0].focus();
    return;
  }

  quoteForm.reset();
  validationAttempted = false;
  formStatus.textContent = 'Thanks for trying the demo. Your enquiry passed validation, but nothing was sent or stored.';
  formStatus.focus();
});

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => {
    serviceField.value = link.dataset.service;
    formStatus.textContent = '';
    if (validationAttempted) validateField(serviceField);
  });
}

quoteForm.noValidate = true;
quoteForm.querySelector('button[type="submit"]').disabled = false;

for (const [field, value] of Object.entries(CONTACT_DETAILS)) {
  const text = value.trim();
  if (!text) continue;

  for (const element of document.querySelectorAll(`[data-contact="${field}"]`)) {
    element.textContent = text;
    if (field === 'phone') element.href = `tel:${text.replace(/[^+\d]/g, '')}`;
    if (field === 'email') element.href = `mailto:${text}`;
  }
}

const whatsappDigits = WHATSAPP_NUMBER.replace(/\D/g, '');

if (/^[1-9]\d{6,14}$/.test(whatsappDigits)) {
  for (const link of document.querySelectorAll('[data-whatsapp-link]')) {
    link.href = `https://wa.me/${whatsappDigits}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    if (link.classList.contains('whatsapp-float')) {
      link.setAttribute('aria-label', 'Chat with Carrygo on WhatsApp (opens in a new tab)');
      link.title = 'Chat with Carrygo on WhatsApp';
    }
  }

  for (const element of document.querySelectorAll('[data-whatsapp-value]')) {
    element.textContent = `+${whatsappDigits} (opens in a new tab)`;
  }
}
