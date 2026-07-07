/**
 * Portfolio JavaScript Logic
 * Mohamed Nizar S
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Toggle
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger icon between bars and times
            const icon = navToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when links are clicked on mobile
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // 2. Navbar Scroll Style Change
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Typewriter Effect
    const typewriter = document.getElementById('typewriter-text');
    if (typewriter) {
        const words = JSON.parse(typewriter.getAttribute('data-words'));
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let delay = 150;

        function type() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typewriter.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                delay = 75; // faster deleting
            } else {
                typewriter.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                delay = 120; // normal typing
            }

            if (!isDeleting && charIndex === currentWord.length) {
                delay = 2000; // pause at completion
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                delay = 500; // brief pause before next word
            }

            setTimeout(type, delay);
        }
        
        setTimeout(type, 1000);
    }

    // 4. Particle Background Canvas
    initParticleCanvas();

    // 5. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Interactive Developer Terminal
    initTerminal();
});

/* Particle Background Setup */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    let particles = [];
    const maxParticles = Math.min(60, Math.floor((width * height) / 25000)); // Adaptive particle count
    
    const mouse = {
        x: null,
        y: null,
        radius: 120
    };

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 0.6;
            this.speedY = (Math.random() - 0.5) * 0.6;
            this.baseColor = Math.random() > 0.5 ? '#6366f1' : '#06b6d4'; // indigo or cyan
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Boundary collision
            if (this.x < 0 || this.x > width) this.speedX *= -1;
            if (this.y < 0 || this.y > height) this.speedY *= -1;

            // Mouse interaction
            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.hypot(dx, dy);

                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    // Move slightly away from mouse
                    this.x -= (dx / distance) * force * 1.5;
                    this.y -= (dy / distance) * force * 1.5;
                }
            }
        }

        draw() {
            ctx.fillStyle = this.baseColor;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.hypot(dx, dy);

                if (dist < 100) {
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }

    animate();
}

/* Terminal Console Setup */
const TERMINAL_DATA = {
    about: [
        "<span class='highlight'>MOHAMED NIZAR S</span> - Full Stack Developer",
        "--------------------------------------------------",
        "Summary: Fresh MCA graduate with hands-on experience in building secure,",
        "modern web applications. Passionate about software architecture,",
        "responsive design, and clean database integrations.",
        "Education:",
        "  - MCA, SRM Institute of Science and Technology (CGPA: 8.65) | 2024 - 2026",
        "  - BCA, Mohamed Sathak College (CGPA: 6.67) | 2020 - 2023"
    ],
    skills: [
        "<span class='highlight'>TECHNICAL CAPABILITIES</span>",
        "--------------------------------------------------",
        "  • <span class='accent'>Languages</span>: Java, JavaScript (ES6+), HTML5, CSS3, Python (Basic)",
        "  • <span class='accent'>Frontend</span>: DOM Manipulation, CSS Flexbox & Grid, Responsive Design",
        "  • <span class='accent'>Backend</span>: OOP, Java-based Web Development",
        "  • <span class='accent'>Database</span>: MySQL, SQL Queries, Database Integrations",
        "  • <span class='accent'>Core CS</span>: Data Structures & Algorithms (DSA), SDLC Concepts",
        "  • <span class='accent'>Tools</span>: Git, GitHub, VS Code, Chrome Developer Tools"
    ],
    projects: [
        "<span class='highlight'>PORTFOLIO PROJECTS</span>",
        "--------------------------------------------------",
        "1. <span class='accent'>Smart Online Attendance System</span>",
        "   - Tech Stack: HTML, CSS, JS, MySQL",
        "   - Highlights: OTP authentication to prevent proxy logins, IP campus restrictions,",
        "                 and teacher/student role-based interactive dashboards.",
        "",
        "2. <span class='accent'>XR1: The Reign of Racegrid</span>",
        "   - Tech Stack: Python, Streamlit, Pandas, NumPy, Matplotlib, Seaborn",
        "   - Highlights: Motorsport telemetry analytics with predictive strategy and",
        "                 automated anomaly detection pipelines."
    ],
    experience: [
        "<span class='highlight'>WORK EXPERIENCE</span>",
        "--------------------------------------------------",
        "<span class='accent'>Social Media Analytics Intern</span> @ Tieke (Jun 2025 - Jul 2025)",
        "  - Modeled audience patterns from data sets of 10,000+ data points.",
        "  - Constructed reporting dashboards, decreasing manual assessment times by 40%.",
        "  - Coded automated data-cleaning scripts, increasing team delivery speeds."
    ],
    contact: [
        "<span class='highlight'>CONTACT INFORMATION</span>",
        "--------------------------------------------------",
        "  • <span class='accent'>Email</span>: mdnizar05@gmail.com",
        "  • <span class='accent'>Phone</span>: +91 6383007267",
        "  • <span class='accent'>Location</span>: Chennai, Tamil Nadu, India",
        "  • <span class='accent'>GitHub</span>: https://github.com/mdnizar05",
        "  • <span class='accent'>LinkedIn</span>: https://linkedin.com/in/mohamed-nizar-s"
    ],
    help: [
        "Available commands:",
        "  - <span class='accent'>about</span>: Tell you about myself",
        "  - <span class='accent'>skills</span>: Display technical expertise",
        "  - <span class='accent'>projects</span>: List featured applications",
        "  - <span class='accent'>experience</span>: Show work experience details",
        "  - <span class='accent'>contact</span>: How to reach me",
        "  - <span class='accent'>secret</span>: Run a special module",
        "  - <span class='accent'>clear</span>: Clear terminal logs"
    ],
    secret: [
        "<span class='highlight'>INITIALIZING SWAG PROTOCOL... </span>",
        "--------------------------------------------------",
        "███████╗██╗    ██╗ █████╗  ██████╗ ",
        "██╔════╝██║    ██║██╔══██╗██╔════╝ ",
        "███████╗██║ █╗ ██║███████║██║  ███╗",
        "╚════██║██║███╗██║██╔══██║██║   ██║",
        "███████║╚███╔███╔╝██║  ██║╚██████╔╝",
        "╚══════╝ ╚══╝╚══╝ ╚═╝  ╚═╝ ╚═════╝ ",
        "Status: System fully operational. Swag level overloaded. 😎"
    ]
};

function initTerminal() {
    const input = document.getElementById('terminal-input');
    const outputContainer = document.getElementById('terminal-output');
    const body = document.getElementById('terminal-body');

    if (!input || !outputContainer) return;

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = input.value.trim().toLowerCase();
            input.value = '';

            // Print the entered prompt
            printLine(`guest@nizar-dev:~$ ${command}`, 'user-input');

            if (command === '') return;

            // Process command
            setTimeout(() => {
                processCommand(command);
            }, 100);
        }
    });

    // Handle clicks inside terminal to focus the input field
    body.addEventListener('click', () => {
        input.focus();
    });

    function printLine(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.innerHTML = text;
        outputContainer.appendChild(line);
        body.scrollTop = body.scrollHeight; // Autoscroll to bottom
    }

    function processCommand(cmd) {
        if (cmd === 'clear') {
            outputContainer.innerHTML = '';
            return;
        }

        if (TERMINAL_DATA[cmd]) {
            TERMINAL_DATA[cmd].forEach(line => {
                printLine(line);
            });
        } else {
            printLine(`bash: command not found: <span class='error'>${cmd}</span>. Type <span class='highlight'>help</span> for valid queries.`, 'error-line');
        }
        printLine('', 'blank'); // blank spacing
    }
}

// Window global helper for click-shortcuts
window.runShortcut = function(cmd) {
    const input = document.getElementById('terminal-input');
    if (input) {
        input.value = cmd;
        input.focus();
        
        // Dispatch enter event to run command
        const event = new KeyboardEvent('keydown', { key: 'Enter' });
        input.dispatchEvent(event);
    }
};

/* Contact Form Handle Mock */
function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const status = document.getElementById('form-status');
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    status.innerHTML = "<i class='fa-solid fa-spinner fa-spin'></i> Encrypting message transmission...";
    status.className = "form-status";

    setTimeout(() => {
        // Mock successful validation and submission
        if (name && email && message) {
            status.innerHTML = "<i class='fa-solid fa-circle-check'></i> Secure transmission successful! Talk soon, " + name + ".";
            status.className = "form-status success";
            form.reset();
        } else {
            status.innerHTML = "<i class='fa-solid fa-triangle-exclamation'></i> Missing essential fields. Transmission aborted.";
            status.className = "form-status error";
        }
    }, 1500);
}
