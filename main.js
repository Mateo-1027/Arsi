// ===================================
// ARSI SPECIALTY COFFEE - MAIN JS
// ===================================

// Navbar scroll behavior
const navbar = document.querySelector('.navbar');
const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
if (navbarToggle) {
  navbarToggle.addEventListener('click', () => {
    navbarToggle.classList.toggle('active');
    navbarMenu.classList.toggle('active');
  });

  // Close menu when clicking on a link
  const navLinks = navbarMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navbarToggle.classList.remove('active');
      navbarMenu.classList.remove('active');
    });
  });
}

// WhatsApp link generator
function generateWhatsAppLink(productName = '') {
  const phone = '5491124902727'; // Argentina format
  let message = '¡Hola! Me gustaría hacer un pedido';
  
  if (productName) {
    message += ` de ${productName}`;
  }
  
  message += '. ¿Podrían darme más información?';
  
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

// Add WhatsApp functionality to all order buttons
document.addEventListener('DOMContentLoaded', () => {
  const orderButtons = document.querySelectorAll('[data-coffee-name]');
  
  orderButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const coffeeName = button.getAttribute('data-coffee-name');
      window.open(generateWhatsAppLink(coffeeName), '_blank');
    });
  });
  
  // Floating WhatsApp button
  const whatsappFloat = document.querySelector('.whatsapp-float');
  if (whatsappFloat) {
    whatsappFloat.addEventListener('click', () => {
      window.open(generateWhatsAppLink(), '_blank');
    });
  }
});

// Intersection Observer for fade-in animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with the 'observe' class
document.addEventListener('DOMContentLoaded', () => {
  const elementsToObserve = document.querySelectorAll('.observe');
  elementsToObserve.forEach(el => observer.observe(el));
});

// Set active nav link based on current page
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-menu a');
  
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });
});

// Contact form handling (basic validation)
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.querySelector('#name').value;
    const email = document.querySelector('#email').value;
    const message = document.querySelector('#message').value;
    
    // Create WhatsApp message with form data
    const whatsappMessage = `Hola, soy ${name} (${email}). ${message}`;
    window.open(generateWhatsAppLink(''), '_blank');
    
    // Reset form
    contactForm.reset();
    alert('¡Gracias! Te redirigiremos a WhatsApp para completar tu consulta.');
  });
}
