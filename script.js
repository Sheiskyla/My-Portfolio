function downloadCV() {
    const cvContent = `
ADEOLA AJEWOLE AYOMIDE VICTORIA ADEOLA
Frontend Developer | Full Stack Developer
Nigeria | ajewoleadeola386@gmail.com | +2349065606081

PROFILE: Creative frontend developer building modern, responsive web applications.
SKILLS: HTML (95%), CSS (80%), JS (75%), React (70%), Tailwind (88%), Node.js (75%).
PROJECTS: Bank System, Google Keep Clone, Portfolio, Weather App.
`;

    const blob = new Blob([cvContent.trim()], { type: "text/plain;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Ajewole_Ayomide_CV.txt";
    link.click();
    URL.revokeObjectURL(link.href);
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.typing-text')) {
        new Typed('.typing-text', {
            strings: ['Frontend Developer', 'Web Developer', 'Designer', 'SQI ICT Student'],
            typeSpeed: 70,
            backSpeed: 70,
            backDelay: 1000,
            loop: true,
        });
    }

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        const applyTheme = (theme) => {
            document.body.classList.toggle('light-mode', theme === 'light');
            if (icon) icon.className = theme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        };

        applyTheme(localStorage.getItem('theme') || 'dark');

        themeToggle.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            if (icon) icon.className = isLight ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
        });
    }

    const menuIcon = document.querySelector('#menu-icon');
    const navbar = document.querySelector('.navbar ul');
    
    const closeMenu = () => {
        menuIcon?.classList.remove('fa-xmark');
        navbar?.classList.remove('active');
    };

    if (menuIcon) {
        menuIcon.onclick = () => {
            menuIcon.classList.toggle('fa-xmark');
            navbar.classList.toggle('active');
        };
    }

    document.querySelectorAll('.navbar ul li a').forEach(link => {
        link.addEventListener('click', (e) => {
            closeMenu();
            const href = link.getAttribute('href');
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                document.querySelectorAll('.skill-progress').forEach(bar => {
                    bar.style.width = bar.getAttribute('data-width') + '%';
                });
                observer.unobserve(skillsSection);
            }
        }, { threshold: 0.3 });
        observer.observe(skillsSection);
    }

    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            window.location.href = `mailto:ajewoleadeola386@gmail.com?subject=${encodeURIComponent(formData.get('subject'))}&body=${encodeURIComponent(`From: ${formData.get('name')}\n\n${formData.get('message')}`)}`;
            alert('Opening your email client...');
            this.reset();
        });
    }
});