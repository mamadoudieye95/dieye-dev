// Year
document.getElementById('year').textContent = new Date().getFullYear();

// AOS
AOS.init({ duration: 700, once: true, easing: 'ease-out' });

// Typed.js for job titles
new Typed('#typed-job', {
  strings: ['Développeur Web', 'Intégrateur UI', 'Freelance'],
  typeSpeed: 45,
  backSpeed: 25,
  backDelay: 1500,
  loop: true
});

// Optional: type the name once
new Typed('#typed-name', {
  strings: ['Mamadou'],
  typeSpeed: 60,
  showCursor: false
});

// GSAP entrance
window.addEventListener('load', () => {
  gsap.from('.navbar', { y: -30, opacity: 0, duration: .6, ease: 'power3.out' });
});

// Smooth active link highlight
const navLinks = document.querySelectorAll('.nav-link');
const sections = [...navLinks].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
const setActive = () => {
  let idx = sections.length - 1;
  for (let i = 0; i < sections.length; i++) {
    if (window.scrollY + 120 < sections[i].offsetTop) { idx = i - 1; break; }
  }
  navLinks.forEach(l => l.classList.remove('active'));
  if (idx >= 0) document.querySelector(`.nav-link[href="#${sections[idx].id}"]`)?.classList.add('active');
};
document.addEventListener('scroll', setActive); setActive();

// Portfolio filter (simple)
const buttons = document.querySelectorAll('[data-filter]');
const items = document.querySelectorAll('#portfolio-grid [data-category]');
buttons.forEach(btn => btn.addEventListener('click', () => {
  buttons.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  items.forEach(it => {
    it.style.display = (f === 'all' || it.dataset.category === f) ? '' : 'none';
    if (it.style.display !== 'none') {
      it.querySelector('.project-card').style.transform = 'translateY(0)';
      it.querySelector('.project-card').style.opacity = '1';
    }
  });
}));

// Contact form (demo only)
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  status.textContent = 'Envoi...';
  setTimeout(() => {
    status.textContent = 'Merci ! Votre message a bien été envoyé.';
    form.reset();
  }, 900);
});


document.getElementById("contact-form").addEventListener("submit", function(e){
    e.preventDefault(); // stoppe l’envoi normal

    let nom = document.querySelector('input[name="nom"]').value;
    let email = document.querySelector('input[type="email"]').value;
    let message = document.querySelector('textarea').value;

    let whatsappMessage = 
        "Nouveau message depuis ton site:%0A" +
        "👤 Nom : " + nom + "%0A" +
        "📧 Email : " + email + "%0A" +
        "💬 Message : " + message;

    let url = "https://wa.me/221774069500?text=" + whatsappMessage;

    window.open(url, "_blank");
});
