// Auto update year
const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();


// Simple hover effect for services
const services = document.querySelectorAll('.services .container > div');

services.forEach(service => {
  service.addEventListener('mouseenter', () => {
    service.style.transform = 'scale(1.05)';
    service.style.transition = '0.3s ease';
  });

  service.addEventListener('mouseleave', () => {
    service.style.transform = 'scale(1)';
  });
});
