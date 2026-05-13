const testimonials = [
  {
    quote:
      '“Una vez se me averió el carro en hora punta, no sabía a dónde llamar, pero AutoMatch me ayudó a encontrar rápidamente a un mecánico especializado”',
    name: 'Lily Huerta',
    role: 'Usuario',
  },
  {
    quote:
      '“Me encantó poder comparar precios y reseñas antes de decidir. Todo fue claro desde el inicio.”',
    name: 'Carlos Medina',
    role: 'Conductor',
  },
  {
    quote:
      '“Como mecánico, la app me ayudó a recibir solicitudes acordes a mi especialidad y mejorar mi reputación.”',
    name: 'Andrea Rivas',
    role: 'Mecánica',
  },
];

let currentIndex = 0;

function renderTestimonial(index) {
  const safeIndex = ((index % testimonials.length) + testimonials.length) %
    testimonials.length;
  currentIndex = safeIndex;

  const { quote, name, role } = testimonials[currentIndex];
  const quoteEl = document.getElementById('t-quote');
  const nameEl = document.getElementById('t-name');
  const roleEl = document.getElementById('t-role');

  if (quoteEl) quoteEl.textContent = quote;
  if (nameEl) nameEl.textContent = name;
  if (roleEl) roleEl.textContent = role;
}

function bindTestimonialNav() {
  const prevBtn = document.querySelector('.testimonial__nav--prev');
  const nextBtn = document.querySelector('.testimonial__nav--next');

  prevBtn?.addEventListener('click', () => renderTestimonial(currentIndex - 1));
  nextBtn?.addEventListener('click', () => renderTestimonial(currentIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') renderTestimonial(currentIndex - 1);
    if (e.key === 'ArrowRight') renderTestimonial(currentIndex + 1);
  });
}

function bindContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      status.textContent = 'Please complete all fields.';
      return;
    }

    status.textContent = 'Message ready to send (demo).';
    form.reset();
  });
}

renderTestimonial(0);
bindTestimonialNav();
bindContactForm();
