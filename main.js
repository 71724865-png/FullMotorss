/**
 * FullMotorss - Main Interactive Logic
 * WhatsApp Integration, Service Filters & Calculator
 */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      if (navLinks.classList.contains('active')) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'var(--bg-card)';
        navLinks.style.padding = '1.5rem';
        navLinks.style.borderBottom = '1px solid var(--border-color)';
      } else {
        navLinks.style.display = '';
      }
    });
  }

  // Active Navbar Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinksList = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinksList.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Services Catalog Filter
  const tabBtns = document.querySelectorAll('.tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      serviceCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Interactive WhatsApp Calculator
  const vehiculoSelect = document.getElementById('vehiculoSelect');
  const servicioSelect = document.getElementById('servicioSelect');
  const notasInput = document.getElementById('notasInput');

  const summaryVehiculo = document.getElementById('summaryVehiculo');
  const summaryServicio = document.getElementById('summaryServicio');
  const summaryPrecio = document.getElementById('summaryPrecio');
  const sendWhatsappBtn = document.getElementById('sendWhatsappBtn');

  function updateCalculatorSummary() {
    if (!vehiculoSelect || !servicioSelect) return;

    const selectedVehiculo = vehiculoSelect.value;
    const selectedServicioOption = servicioSelect.options[servicioSelect.selectedIndex];
    const selectedServicio = selectedServicioOption.value;
    const priceEst = selectedServicioOption.getAttribute('data-price') || 'A Cotizar';

    if (summaryVehiculo) summaryVehiculo.textContent = selectedVehiculo;
    if (summaryServicio) summaryServicio.textContent = selectedServicio;
    if (summaryPrecio) summaryPrecio.textContent = priceEst.includes('S/') || priceEst.includes('Consultar') ? priceEst : `S/ ${priceEst}`;
  }

  if (vehiculoSelect && servicioSelect) {
    vehiculoSelect.addEventListener('change', updateCalculatorSummary);
    servicioSelect.addEventListener('change', updateCalculatorSummary);
    updateCalculatorSummary();
  }

  if (sendWhatsappBtn) {
    sendWhatsappBtn.addEventListener('click', () => {
      const vehiculo = vehiculoSelect ? vehiculoSelect.value : '';
      const servicio = servicioSelect ? servicioSelect.value : '';
      const notas = notasInput ? notasInput.value.trim() : '';

      let message = `*SOLICITUD DE COTIZACIÓN - FULLMOTORSS*\n\n`;
      message += `📌 *Slogan:* Rapidez, puntualidad y disponibilidad inmediata\n`;
      message += `🚗 *Vehículo:* ${vehiculo}\n`;
      message += `🔧 *Servicio:* ${servicio}\n`;
      if (notas) {
        message += `📝 *Detalles/Modelo:* ${notas}\n`;
      }
      message += `📍 *Ubicación de referencia:* Jr. Francisco Pizarro Nº 654, Bagua Grande - Amazonas\n\n`;
      message += `_Por favor confirmarme disponibilidad inmediata._`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/51935299493?text=${encodedMessage}`;

      window.open(whatsappUrl, '_blank');
    });
  }

  // Copy Address Button
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      const addressText = "Jr. Francisco Pizarro Nº 654, Bagua grande - Amazonas";
      navigator.clipboard.writeText(addressText).then(() => {
        const originalText = copyAddressBtn.innerHTML;
        copyAddressBtn.innerHTML = `<i class="fa-solid fa-check" style="color: var(--whatsapp-green);"></i> ¡Copiado!`;
        setTimeout(() => {
          copyAddressBtn.innerHTML = originalText;
        }, 2000);
      }).catch(err => {
        alert(`Dirección: ${addressText}`);
      });
    });
  }
});

// Keyframe Animations dynamically added
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
