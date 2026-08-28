const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const backTop = document.querySelector('.back-top');

function setTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem('fayaz-theme', theme);
    const dark = theme === 'dark';
    themeIcon.textContent = dark ? '☼' : '◐';
    themeToggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

setTheme(localStorage.getItem('fayaz-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
themeToggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
document.querySelectorAll('.site-nav a').forEach((link) => link.addEventListener('click', () => siteNav.classList.remove('open')));

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
    revealObserver.observe(element);
});

window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 600), { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const form = document.querySelector('.contact-form');
const formStatus = document.querySelector('.form-status');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = [...form.querySelectorAll('input, textarea')];
    const invalid = fields.find((field) => !field.value.trim() || (field.type === 'email' && !field.validity.valid));
    if (invalid) {
        formStatus.textContent = 'Please complete every field with valid details.';
        invalid.focus();
        return;
    }
    formStatus.textContent = 'Thanks. Your message is ready once contact details are connected.';
    form.reset();
});