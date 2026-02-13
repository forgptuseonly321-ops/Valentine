// Typewriter Effect for Hero Text
const texts = [
  "Our Love Story Begins Here... 💕",
  "Forever & Always Together ♾️",
  "You Are My Everything 🥰",
  "My Heart Belongs To You ❤️"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeWriter() {
  const typeElement = document.querySelector('.type');
  const currentText = texts[textIndex];
  
  if (!isDeleting) {
    typeElement.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    
    if (charIndex === currentText.length) {
      isDeleting = true;
      typeSpeed = 2000; // Pause at end
    } else {
      typeSpeed = 100;
    }
  } else {
    typeElement.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    
    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typeSpeed = 500; // Pause before new text
    } else {
      typeSpeed = 50;
    }
  }
  
  setTimeout(typeWriter, typeSpeed);
}

// Start typewriter when page loads
window.addEventListener('load', () => {
  setTimeout(typeWriter, 1000);
});

// Love Counter - Days, Hours, Minutes, Seconds together
// Change this date to when you started dating!
const startDate = new Date('2023-08-24T00:00:00'); // Change to your date

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;
  
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

// Update counter every second
setInterval(updateCounter, 1000);
updateCounter();

// Flip Card Function
function flipCard(card) {
  card.classList.toggle('flipped');
}

// Quiz Reveal Answer
function revealAnswer(button, answerText) {
  const answerDiv = button.nextElementSibling;
  if (answerDiv.classList.contains('hidden')) {
    answerDiv.textContent = answerText;
    answerDiv.classList.remove('hidden');
    button.textContent = 'Hide Answer';
  } else {
    answerDiv.classList.add('hidden');
    button.textContent = 'Reveal Answer';
  }
}

// Main Surprise Function
function showSurprise() {
  const surpriseDiv = document.getElementById("surprise");
  surpriseDiv.classList.remove("hidden");
  
  // Create confetti hearts burst
  confettiHearts();
  
  // Fireworks effect
  createFireworks();
  
  // Play celebration sound effect (optional - uncomment if you add sound)
  // const celebrationSound = new Audio('celebration.mp3');
  // celebrationSound.play();
}

// Yes Button Response
function showYesResponse() {
  document.getElementById('yesResponse').classList.remove('hidden');
  
  // Extra celebration
  for(let i = 0; i < 50; i++) {
    setTimeout(() => {
      createHeart();
    }, i * 100);
  }
  
  // Mega confetti
  for(let i = 0; i < 5; i++) {
    setTimeout(() => {
      confettiHearts();
    }, i * 300);
  }
}

// Moving No Button (funny interaction)
function moveButton(button) {
  const maxX = window.innerWidth - button.offsetWidth - 50;
  const maxY = window.innerHeight - button.offsetHeight - 50;
  
  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);
  
  button.style.position = 'fixed';
  button.style.left = randomX + 'px';
  button.style.top = randomY + 'px';
  button.style.transition = 'all 0.3s ease';
}

// Floating Hearts Animation
setInterval(() => {
  createHeart();
}, 800);

function createHeart() {
  const heart = document.createElement("div");
  const hearts = ["💖", "💕", "💗", "💓", "💝", "❤️", "🧡", "💛", "💚", "💙", "💜"];
  heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
  
  heart.style.position = "fixed";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "-50px";
  heart.style.fontSize = (Math.random() * 30 + 20) + "px";
  heart.style.opacity = 0.9;
  heart.style.zIndex = 9999;
  heart.style.pointerEvents = "none";
  heart.style.animation = "float 8s linear";
  
  document.body.appendChild(heart);
  
  setTimeout(() => heart.remove(), 8000);
}

// Confetti Hearts Burst
function confettiHearts() {
  const colors = ["❤️", "💖", "💕", "💗", "💝", "💓", "🌹", "💐", "🌺", "🌸"];
  
  for(let i = 0; i < 50; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.innerHTML = colors[Math.floor(Math.random() * colors.length)];
      
      heart.style.position = "fixed";
      heart.style.left = "50%";
      heart.style.top = "50%";
      heart.style.fontSize = (Math.random() * 25 + 20) + "px";
      heart.style.zIndex = 10000;
      heart.style.pointerEvents = "none";
      
      const angle = (Math.PI * 2 * i) / 50;
      const velocity = 200 + Math.random() * 200;
      const tx = Math.cos(angle) * velocity;
      const ty = Math.sin(angle) * velocity;
      
      heart.style.animation = `burst-${i} 2s ease-out forwards`;
      
      const style = document.createElement('style');
      style.innerHTML = `
        @keyframes burst-${i} {
          to {
            transform: translate(${tx}px, ${ty}px) rotate(${Math.random() * 360}deg);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
      
      document.body.appendChild(heart);
      
      setTimeout(() => {
        heart.remove();
        style.remove();
      }, 2000);
    }, i * 20);
  }
}

// Fireworks Effect
function createFireworks() {
  for(let i = 0; i < 8; i++) {
    setTimeout(() => {
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * (window.innerHeight * 0.6);
      launchFirework(x, y);
    }, i * 400);
  }
}

function launchFirework(x, y) {
  const colors = ['#ff0844', '#ffb199', '#ff6ec7', '#7b68ee', '#00ff87', '#60efff', '#ffd6e0'];
  const particles = 30;
  
  for(let i = 0; i < particles; i++) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '8px';
    particle.style.height = '8px';
    particle.style.borderRadius = '50%';
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.zIndex = 10000;
    particle.style.pointerEvents = 'none';
    particle.style.boxShadow = `0 0 10px ${colors[Math.floor(Math.random() * colors.length)]}`;
    
    const angle = (Math.PI * 2 * i) / particles;
    const velocity = 100 + Math.random() * 150;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;
    
    particle.style.animation = `firework-${i} 1.5s ease-out forwards`;
    
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes firework-${i} {
        0% {
          transform: translate(0, 0) scale(1);
          opacity: 1;
        }
        100% {
          transform: translate(${tx}px, ${ty + 100}px) scale(0);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
      particle.remove();
      style.remove();
    }, 1500);
  }
}

// Music Toggle Function
let isMusicPlaying = true;

function toggleMusic() {
  const music = document.getElementById('bgMusic');
  const icon = document.getElementById('musicIcon');
  
  if (isMusicPlaying) {
    music.pause();
    icon.textContent = '🔇';
    isMusicPlaying = false;
  } else {
    music.play();
    icon.textContent = '🎵';
    isMusicPlaying = true;
  }
}

// Smooth Scroll for Better UX
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Add sparkle effect on mouse move
let sparkleTimeout;

document.addEventListener('mousemove', (e) => {
  clearTimeout(sparkleTimeout);
  
  sparkleTimeout = setTimeout(() => {
    if (Math.random() > 0.7) {
      createSparkle(e.clientX, e.clientY);
    }
  }, 50);
});

function createSparkle(x, y) {
  const sparkle = document.createElement('div');
  sparkle.innerHTML = '✨';
  sparkle.style.position = 'fixed';
  sparkle.style.left = x + 'px';
  sparkle.style.top = y + 'px';
  sparkle.style.fontSize = '20px';
  sparkle.style.zIndex = 9998;
  sparkle.style.pointerEvents = 'none';
  sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
  
  document.body.appendChild(sparkle);
  
  setTimeout(() => sparkle.remove(), 1000);
}

// Add sparkle animation
const sparkleStyle = document.createElement('style');
sparkleStyle.innerHTML = `
  @keyframes sparkleAnimation {
    0% {
      transform: scale(0) rotate(0deg);
      opacity: 1;
    }
    50% {
      transform: scale(1.2) rotate(180deg);
      opacity: 0.8;
    }
    100% {
      transform: scale(0) rotate(360deg);
      opacity: 0;
    }
  }
`;
document.head.appendChild(sparkleStyle);

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all glass sections
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('.glass');
  sections.forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
  });
});

// Add fade in animation
const fadeStyle = document.createElement('style');
fadeStyle.innerHTML = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(fadeStyle);

// Console message for your girlfriend 💖
console.log('%c💖 Hey Beautiful! 💖', 'font-size: 24px; color: #ff4d6d; font-weight: bold;');
console.log('%cYou found the secret message! 🥰', 'font-size: 18px; color: #ff6ec7;');
console.log('%cI love you more than words can say! ♾️', 'font-size: 16px; color: #ffd6e0;');
console.log('%c- Your Forever Programmer 👨‍💻❤️', 'font-size: 14px; color: #7b68ee;');
