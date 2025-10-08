// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Hero CTA Button
const generateBtn = document.getElementById('generateBtn');
generateBtn.addEventListener('click', () => {
    alert('Welcome to Sora 2! Scroll down to try the live demo.');
    document.getElementById('demo').scrollIntoView({ behavior: 'smooth' });
});

// Demo Functionality (Simulated)
const demoBtn = document.getElementById('demoBtn');
const promptInput = document.getElementById('promptInput');
const demoOutput = document.getElementById('demoOutput');

demoBtn.addEventListener('click', () => {
    const prompt = promptInput.value.trim();
    if (prompt) {
        demoOutput.innerHTML = `<p>Generating video for: "${prompt}"...</p><p>✨ Simulated output: A beautiful ${prompt} in 4K! (In a real app, this would render a video.)</p>`;
        promptInput.value = '';
    } else {
        alert('Please enter a prompt!');
    }
});

// Form Submission (Basic - Replace with real backend)
document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    if (email) {
        alert(`Thanks for subscribing with ${email}! We'll notify you when Sora 2 launches.`);
        e.target.reset();
    }
});