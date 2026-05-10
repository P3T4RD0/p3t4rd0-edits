// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal Elements on Scroll
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < triggerBottom) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
// Initial check
revealOnScroll();

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Hover animation for cards (extra subtle movement)
const cards = document.querySelectorAll('.glass');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// --- CONFIGURACIÓN DE DISCORD PARA NAVBAR ---
const CLIENT_ID = '1502885068295901214'; 
const REDIRECT_URI_SHOP = window.location.href.split('#')[0].split('?')[0];

const loginBtn = document.getElementById('login-btn');

// ... dentro del if (accessToken)
if (loginBtn) {
    const span = loginBtn.querySelector('span');
    if (span) span.innerText = 'Cargando...';

    fetch('https://discord.com/api/users/@me', {
        headers: { Authorization: `Bearer ${accessToken}` }, // Sin espacio al final
    })
    .then(res => {
        if (!res.ok) throw new Error('Token inválido');
        return res.json();
    })
    .then(user => {
        if (user.username) {
            // ... resto de tu lógica
        }
    })
    .catch(err => {
        console.error(err);
        if (span) span.innerText = 'Error Login';
    });
}
});

// Pricing Tab System
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to current button and target content
        btn.classList.add('active');
        document.getElementById(targetTab).classList.add('active');
    });
});
