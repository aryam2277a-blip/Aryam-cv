// Scroll to Top Button
window.addEventListener(‘scroll’, function () {
const btn = document.getElementById(‘scrollBtn’);
if (window.scrollY > 300) {
btn.style.display = ‘block’;
} else {
btn.style.display = ‘none’;
}
});

function scrollToTop() {
window.scrollTo({ top: 0, behavior: ‘smooth’ });
}

// Animation on load
window.addEventListener(‘load’, function () {
const cards = document.querySelectorAll(’.card’);
cards.forEach((card, i) => {
card.style.opacity = 0;
card.style.transform = ‘translateY(20px)’;
card.style.transition = opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s;
setTimeout(() => {
card.style.opacity = 1;
card.style.transform = ‘translateY(0)’;
}, 100);
});
});