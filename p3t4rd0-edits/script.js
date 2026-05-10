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
    loginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Login implícito para la web (solo para mostrar el nombre)
        const url = `https://discord.com/api/oauth2/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI_SHOP)}&response_type=token&scope=identify`;
        window.location.href = url;
    });
}

// Detectar retorno del login de la navbar
window.addEventListener('load', () => {
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = fragment.get('access_token');

    if (accessToken) {
        window.history.replaceState({}, document.title, window.location.pathname);
        const span = loginBtn.querySelector('span');
        span.innerText = 'Cargando...';

        fetch('https://discord.com/api/users/@me', {
            headers: { Authorization: `Bearer ${accessToken}` },
        })
        .then(res => res.json())
        .then(user => {
            if (user.username) {
                span.innerText = user.username;
                loginBtn.style.background = 'rgba(255, 255, 255, 0.1)';
                loginBtn.style.border = '1px solid var(--primary)';
                
                if (user.avatar) {
                    const icon = loginBtn.querySelector('.discord-icon');
                    const avatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png`;
                    if (icon) icon.outerHTML = `<img src="${avatarUrl}" style="width:20px;height:20px;border-radius:50%">`;
                }
            }
        })
        .catch(err => {
            console.error('Error:', err);
            span.innerText = 'Error Login';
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
