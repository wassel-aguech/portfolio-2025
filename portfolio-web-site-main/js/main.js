let words = document.querySelectorAll('.word');
words.forEach(word => {
    let letters = word.textContent.split("");
    word.textContent = "";
    letters.forEach((letter) => {
        let span = document.createElement("span");
        span.textContent = letter;
        span.className = 'letter';
        word.append(span);
    });
});
let currentWordIndex = 0;
let maxWordIndex = words.length - 1;
words[currentWordIndex].style.opacity = "1";
let changeText = () => {
    let currentWord = words[currentWordIndex];
    let nextWord = currentWordIndex === maxWordIndex ? words[0] : words[currentWordIndex + 1];

    Array.from(currentWord.replaceChildren).forEach((letter, i) => {
        setTimeout(() => {
            letter.className = "letter out"
        }, i * 80);
    });
    currentWordIndex = currentWordIndex === maxWordIndex ? 0 : currentWordIndex + 1
        ;
};
changeText();
setInterval(changeText, 3000);







// circle skills //

function initializeCircles() {
    const circles = document.querySelectorAll('.circle');
    circles.forEach(elem => {
        var dots = elem.getAttribute("data-dots");
        var marked = elem.getAttribute("data-percent");
        var percent = Math.floor(dots * marked / 100);
        var points = "";
        var rotate = 360 / dots;

        for (let i = 0; i < dots; i++) {
            points += ` <div class="points" style="--i:${i}; --rot:${rotate}deg"></div> `;
        }
        elem.innerHTML = points;
        
        // Animate the marked points
        setTimeout(() => {
            const pointsMarked = elem.querySelectorAll('.points');
            for (let i = 0; i < percent; i++) {
                setTimeout(() => {
                    pointsMarked[i].classList.add('marked');
                }, i * 50);
            }
        }, 500);
    });
}

// Initialize circles when page loads
document.addEventListener('DOMContentLoaded', initializeCircles);

// Function to handle project links
function openProject(element) {
    const projectBox = element.closest('.port-box');
    const projectTitle = projectBox.querySelector('h3').textContent;
    
    // Create a modal or alert for now
    alert(`Projet: ${projectTitle}\n\nCe projet sera bientôt disponible avec un lien direct !`);
    
    // You can replace this with actual project URLs later
    // window.open('https://your-project-url.com', '_blank');
}





// portfolio mixtup section


var mixer = mixitup('.portfolio-gallery');



// active menu ////

let menuli = document.querySelectorAll('header ul li a');
let section = document.querySelectorAll('section');
function activeMenu(){
let len = section.length;
while(--len && window.scrollY + 97 < section [len].offsetTop){}
menuli.forEach (sec => sec.classList.remove("active"));
menuli[len].classList.add("active");

}
activeMenu();
window.addEventListener("scroll", activeMenu);



//  stiky navbar   /////

const header = document.querySelector("header");
window.addEventListener("scroll", function () {
    header.classList.toggle("sticky", window.scrollY > 50)
})


//  toogle icon navbar   /////
let menuIcon = document.querySelector("#menu-icon");
let navlist = document.querySelector(".navlist");

menuIcon.onclick = () => {
    menuIcon.classList.toggle("bx-x")
    navlist.classList.toggle("open");
}

window.onscroll = () => {
    menuIcon.classList.remove("bx-x")
    navlist.classList.remove("open");
}



// parallax //

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-items");
        } else {
            entry.target.classList.remove("show-items");
        }
    });
});

const scrollScale = document.querySelectorAll(".scroll-scale");
scrollScale.forEach((el) => observer.observe(el));

const scrollBottom = document.querySelectorAll(".scroll-bottom");
scrollBottom.forEach((el) => observer.observe(el));

const scrollTop = document.querySelectorAll(".scroll-top");
scrollTop.forEach((el) => observer.observe(el));

// ULTRA PROFESSIONAL PARTICLE SYSTEM
function createProfessionalParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + 'vw';
    particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
    particle.style.animationDelay = Math.random() * 3 + 's';
    
    // Professional colors
    const colors = ['#f59e0b', '#60a5fa', '#10b981', '#8b5cf6'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    // Subtle sizes
    const size = Math.random() * 2 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.opacity = '0.6';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 10000);
}

// Create professional particles less frequently
setInterval(createProfessionalParticle, 3000);

// Create initial professional particles
for (let i = 0; i < 5; i++) {
    setTimeout(createProfessionalParticle, i * 1000);
}

// ULTRA PROFESSIONAL SOUND EFFECTS
function createProfessionalSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    
    // Create a subtle professional sound effect
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.05, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Add subtle sound effects to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function() {
        createProfessionalSound();
        // Add subtle visual effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 100);
    });
});

// ULTRA PROFESSIONAL CURSOR TRAIL
let mouseX = 0, mouseY = 0;
let trail = [];

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create professional trail
    const trailElement = document.createElement('div');
    trailElement.className = 'cursor-trail';
    trailElement.style.left = mouseX + 'px';
    trailElement.style.top = mouseY + 'px';
    
    // Professional colors for trail
    const colors = ['#f59e0b', '#60a5fa', '#10b981'];
    trailElement.style.background = colors[Math.floor(Math.random() * colors.length)];
    trailElement.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
    trailElement.style.opacity = '0.7';
    
    document.body.appendChild(trailElement);
    
    trail.push(trailElement);
    
    // Remove old trail elements
    if (trail.length > 8) {
        const oldTrail = trail.shift();
        if (oldTrail && oldTrail.parentNode) {
            oldTrail.parentNode.removeChild(oldTrail);
        }
    }
    
    // Remove trail element after animation
    setTimeout(() => {
        if (trailElement && trailElement.parentNode) {
            trailElement.parentNode.removeChild(trailElement);
        }
    }, 1200);
});

// Update cursor trail CSS
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    .cursor-trail {
        position: fixed;
        width: 3px;
        height: 3px;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: trailFade 1.2s ease-out forwards;
    }
    
    @keyframes trailFade {
        0% {
            opacity: 0.7;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0.1);
        }
    }
`;
document.head.appendChild(trailStyle);

// Enhanced hover effects for futuristic elements
document.querySelectorAll('.service-box, .port-box, .btn').forEach(element => {
    element.addEventListener('mouseenter', function() {
        this.style.transform = this.style.transform + ' scale(1.02)';
    });
    
    element.addEventListener('mouseleave', function() {
        this.style.transform = this.style.transform.replace(' scale(1.02)', '');
    });
});

// Dynamic background color change based on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    document.body.style.backgroundPosition = `center ${rate}px`;
});

// Add glow effect to active navigation items
document.querySelectorAll('.navlist a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.navlist a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Enhanced typing animation for changing text
const animatedWords = document.querySelectorAll('.word');
let currentAnimatedWordIndex = 0;
let maxAnimatedWordIndex = animatedWords.length - 1;

function typeWord(word, callback) {
    const letters = word.textContent.split('');
    word.textContent = '';
    let i = 0;
    
    const typeInterval = setInterval(() => {
        if (i < letters.length) {
            word.textContent += letters[i];
            i++;
        } else {
            clearInterval(typeInterval);
            setTimeout(callback, 2000);
        }
    }, 100);
}

function eraseWord(word, callback) {
    const letters = word.textContent.split('');
    let i = letters.length;
    
    const eraseInterval = setInterval(() => {
        if (i > 0) {
            word.textContent = letters.slice(0, i - 1).join('');
            i--;
        } else {
            clearInterval(eraseInterval);
            callback();
        }
    }, 50);
}

function cycleWords() {
    const currentWord = animatedWords[currentAnimatedWordIndex];
    const nextWord = animatedWords[currentAnimatedWordIndex === maxAnimatedWordIndex ? 0 : currentAnimatedWordIndex + 1];
    
    typeWord(currentWord, () => {
        setTimeout(() => {
            eraseWord(currentWord, () => {
                currentAnimatedWordIndex = currentAnimatedWordIndex === maxAnimatedWordIndex ? 0 : currentAnimatedWordIndex + 1;
                cycleWords();
            });
        }, 1000);
    });
}

// Start the enhanced typing animation
cycleWords();

// Advanced cursor trail effect
// Use existing mouseX, mouseY, and trail variables

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create cursor trail
    const trailElement = document.createElement('div');
    trailElement.className = 'cursor-trail';
    trailElement.style.left = mouseX + 'px';
    trailElement.style.top = mouseY + 'px';
    document.body.appendChild(trailElement);
    
    trail.push(trailElement);
    
    // Remove old trail elements
    if (trail.length > 20) {
        const oldTrail = trail.shift();
        if (oldTrail && oldTrail.parentNode) {
            oldTrail.parentNode.removeChild(oldTrail);
        }
    }
    
    // Remove trail element after animation
    setTimeout(() => {
        if (trailElement && trailElement.parentNode) {
            trailElement.parentNode.removeChild(trailElement);
        }
    }, 1000);
});

// Add CSS for cursor trail
const style = document.createElement('style');
style.textContent = `
    .cursor-trail {
        position: fixed;
        width: 4px;
        height: 4px;
        background: var(--primary-cyan);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: trailFade 1s ease-out forwards;
        box-shadow: 0 0 10px var(--primary-cyan);
    }
    
    @keyframes trailFade {
        0% {
            opacity: 1;
            transform: scale(1);
        }
        100% {
            opacity: 0;
            transform: scale(0.1);
        }
    }
`;
document.head.appendChild(style);

// Advanced scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
        }
    });
}, observerOptions);

// Observe all sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    scrollObserver.observe(section);
});

// Add CSS for scroll animations
const scrollStyle = document.createElement('style');
scrollStyle.textContent = `
    @keyframes fadeInUp {
        0% {
            opacity: 0;
            transform: translateY(50px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(scrollStyle);

// Interactive skill bars
document.querySelectorAll('.skill-bar .bar span').forEach(bar => {
    const percentage = bar.style.width;
    bar.style.width = '0%';
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    bar.style.width = percentage;
                }, 500);
            }
        });
    });
    
    skillObserver.observe(bar);
});

// Advanced hover effects for cards
document.querySelectorAll('.service-box, .port-box').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
        this.style.boxShadow = '0 20px 40px rgba(0, 245, 255, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'var(--glass-shadow)';
    });
});

// Dynamic background color based on time of day
function updateBackgroundByTime() {
    const hour = new Date().getHours();
    const body = document.body;
    
    if (hour >= 6 && hour < 12) {
        // Morning - lighter colors
        body.style.setProperty('--primary-cyan', '#00d4ff');
    } else if (hour >= 12 && hour < 18) {
        // Afternoon - normal colors
        body.style.setProperty('--primary-cyan', '#00f5ff');
    } else if (hour >= 18 && hour < 22) {
        // Evening - warmer colors
        body.style.setProperty('--primary-cyan', '#ff6b35');
    } else {
        // Night - darker colors
        body.style.setProperty('--primary-cyan', '#8b5cf6');
    }
}

// Update background every hour
updateBackgroundByTime();
setInterval(updateBackgroundByTime, 3600000);

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Advanced form validation with futuristic effects
document.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
        this.parentElement.style.boxShadow = 'var(--hover-glow)';
    });
    
    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
        this.parentElement.style.boxShadow = 'var(--glass-shadow)';
    });
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: rippleEffect 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);





