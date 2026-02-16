function downloadCV() {
    const cvContent = `
ADEOLA AJEWOLE AYOMIDE VICTORIA ADEOLA
Frontend Developer | Full Stack Developer | Tech Entrepreneur & Designer
Nigeria
Email: ajewoleadeola386@gmail.com
Phone: +2349065606081

--------------------------------------

PROFILE
Creative and detail-oriented frontend developer with strong skills in building modern, responsive web applications and digital products. Passionate about design, user experience, and building real-world tech solutions.

--------------------------------------

TECHNICAL SKILLS

• HTML – 95%
• CSS – 80%
• JavaScript – 75%
• React – 70%
• Tailwind CSS – 88%
• Node.js – 75%
• SQL – 65%
• PHP – 50%
• Java – 60%
• Angular – 60%

--------------------------------------

DESIGN & CREATIVE SKILLS

• PowerPoint Presentation Design  
• Flyer Design (Birthdays, Events, Business Ads)  
• Birthday Designs  
• Social Media Graphics  
• Canva Design  
• Branding Visuals  

--------------------------------------

TOOLS

• VS Code  
• GitHub  
• Canva  
• Image Fx
• Microsoft PowerPoint  

--------------------------------------

PROJECTS
• Bank Application System Website
• Google Keep Clone  
• Portfolio Website  
• Tic Tac Toe Game  
• Weather App  
• Business Website Projects  

--------------------------------------

EDUCATION

Computer Science Student  
SIWES Program Participant  

--------------------------------------

INTERESTS

• Web Development  
• Full Stack Web-Applictaions   
• Tech Entrepreneurship  
• Creative Design  

--------------------------------------

Generated from Portfolio Website
`;

    const blob = new Blob([cvContent], { type: "text/plain;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Ajewole_Ayomide_CV.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
document.addEventListener('DOMContentLoaded', () => {
    new Typed('.typing-text', {
        strings: ['Frontend Developer', 'Web Developer', 'Designer', 'Student Studying at SQI College of ICT'],
        typeSpeed: 70,
        backSpeed: 70,
        backDelay: 1000,
        loop: true,
    });

    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (themeToggle) {
        const icon = themeToggle.querySelector('i');
        const currentTheme = localStorage.getItem('theme') || 'dark';
        
        if (currentTheme === 'light') {
            body.classList.add('light-mode');
            icon.classList.replace('fa-moon', 'fa-sun');
        }
        
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-mode');
            if (body.classList.contains('light-mode')) {
                icon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('theme', 'light');
            } else {
                icon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    const navLinks = document.querySelectorAll('.navbar ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
        new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.skill-progress').forEach(bar => {
                        bar.style.width = bar.getAttribute('data-width') + '%';
                    });
                }
            });
        }, { threshold: 0.3 }).observe(skillsSection);
    }

    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1].value;
            const message = this.querySelector('textarea').value;
            
            const mailtoLink = `mailto:ajewoleadeola386@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message)}`;
            
            window.location.href = mailtoLink;
            
            alert('Thank you for your message! I will get back to you soon...');
            this.reset();
        });
    }
});