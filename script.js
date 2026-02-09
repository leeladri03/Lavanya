// Configuration
const CONFIG = {
    crushName: "Lavanya",
    firstSeenDate: new Date('2025-11-17'), // November 17, 2025 - Intern joining day
    reactions: [
        ["Hehe 😄", "That's cute 🙂"],
        ["Okay noted 👀", "Interesting 😊", "Aww 💕"],
        ["I see 👀", "Fair enough 🙂"]
    ],
    loadingMessages: [
        "Loading your smile... 😊",
        "Preparing hearts... 💕",
        "Adding sparkles... ✨",
        "Making it special... 💝",
        "Almost ready... 🌟"
    ]
};

// Calculate days since first seen
function calculateDaysSince() {
    const today = new Date();
    const diffTime = Math.abs(today - CONFIG.firstSeenDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

const daysSince = calculateDaysSince();

let noClickCount = 0;
let currentScreen = 1;
let userResponse = '';
let musicPlaying = false;

// Loading Screen
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingProgress = document.getElementById('loadingProgress');
    const loadingMessage = document.getElementById('loadingMessage');
    
    let progress = 0;
    let messageIndex = 0;
    
    const loadingInterval = setInterval(() => {
        progress += 20;
        loadingProgress.style.width = progress + '%';
        
        if (messageIndex < CONFIG.loadingMessages.length) {
            loadingMessage.textContent = CONFIG.loadingMessages[messageIndex];
            messageIndex++;
        }
        
        if (progress >= 100) {
            clearInterval(loadingInterval);
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                    document.getElementById('screen1').classList.add('active');
                }, 500);
            }, 500);
        }
    }, 600);
});

// Countdown Animation
function animateCountdown() {
    const countdownEl = document.getElementById('daysSince');
    if (!countdownEl) return;
    
    let count = 0;
    const target = daysSince;
    const duration = 2000;
    const increment = target / (duration / 50);
    
    const counter = setInterval(() => {
        count += increment;
        if (count >= target) {
            countdownEl.textContent = target;
            clearInterval(counter);
        } else {
            countdownEl.textContent = Math.floor(count);
        }
    }, 50);
}

// Music Control
function toggleMusic() {
    const music = document.getElementById('bgMusic');
    const musicIcon = document.getElementById('musicIcon');
    
    if (musicPlaying) {
        music.pause();
        musicIcon.textContent = '🔇';
        musicPlaying = false;
    } else {
        music.play();
        musicIcon.textContent = '🎵';
        musicPlaying = true;
    }
}

// Cursor Trail Effect
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.8) {
        createSparkle(e.clientX, e.clientY);
    }
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    
    const colors = ['#ff69b4', '#ff1493', '#ffc0cb', '#ff6b9d'];
    sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
    
    document.getElementById('cursor-trail').appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Navigate to next screen
function nextScreen(screenNum) {
    const currentActive = document.querySelector('.screen.active');
    if (currentActive) {
        currentActive.classList.remove('active');
    }
    
    const nextScreen = document.getElementById(`screen${screenNum}`);
    if (nextScreen) {
        nextScreen.classList.add('active');
        currentScreen = screenNum;
        
        // Trigger countdown animation on screen 2
        if (screenNum === 2) {
            setTimeout(animateCountdown, 300);
        }
    }
}

// Handle question answers
function answer(questionNum, selectedAnswer) {
    const reactions = CONFIG.reactions[questionNum - 1];
    const randomReaction = reactions[Math.floor(Math.random() * reactions.length)];
    
    const reactionEl = document.getElementById(`reaction${questionNum}`);
    reactionEl.textContent = randomReaction;
    
    setTimeout(() => {
        nextScreen(questionNum + 3); // Adjusted for new screen numbers
    }, 1500);
}

// Handle "Do you like me?" response
function handleLikeResponse(response) {
    const noBtn = document.getElementById('noBtn');
    const noHint = document.getElementById('noHint');
    
    if (response === 'yes') {
        userResponse = 'yes';
        nextScreen(7); // You made my day
        createConfetti();
    } else {
        // NO button behavior
        if (noClickCount === 0) {
            noHint.textContent = "Oka sari alochinchavachhu ga 🙂";
            noClickCount++;
        } else if (noClickCount === 1) {
            noHint.textContent = "Please oka sari alochinchu 💙";
            noClickCount++;
        } else {
            userResponse = 'no';
            nextScreen(8); // I respect your honesty
        }
    }
}

// Handle date invitation response
function handleDateResponse(response) {
    if (response === 'yes') {
        nextScreen(17);
        createConfetti();
    } else if (response === 'time') {
        nextScreen(18);
    } else if (response === 'nextweek') {
        nextScreen(19);
    }
}

// Confetti Animation
function createConfetti() {
    const canvas = document.getElementById('confetti');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const confettiPieces = [];
    const colors = ['#ff69b4', '#ff1493', '#ffc0cb', '#ff6b9d', '#c71585'];
    
    for (let i = 0; i < 150; i++) {
        confettiPieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10 + 5,
            color: colors[Math.floor(Math.random() * colors.length)],
            tilt: Math.random() * 10 - 10,
            tiltAngleIncremental: Math.random() * 0.07 + 0.05,
            tiltAngle: 0
        });
    }
    
    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        confettiPieces.forEach((p, index) => {
            ctx.beginPath();
            ctx.lineWidth = p.r / 2;
            ctx.strokeStyle = p.color;
            ctx.moveTo(p.x + p.tilt + p.r, p.y);
            ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r);
            ctx.stroke();
            
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
            p.x += Math.sin(p.d);
            p.tilt = Math.sin(p.tiltAngle - index / 3) * 15;
            
            if (p.y > canvas.height) {
                confettiPieces[index] = {
                    ...p,
                    x: Math.random() * canvas.width,
                    y: -20
                };
            }
        });
        
        requestAnimationFrame(draw);
    }
    
    draw();
    
    // Stop confetti after 5 seconds
    setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 5000);
}

// Reset app
function resetApp() {
    if (confirm('Are you sure you want to close?')) {
        location.reload();
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        resetApp();
    }
});

// Prevent zoom on mobile
document.addEventListener('touchstart', (e) => {
    if (e.touches.length > 1) {
        e.preventDefault();
    }
}, { passive: false });

// Spin Wheel Functionality
let wheelSpinning = false;
const places = [
    { name: "Coffee Shop ☕", emoji: "☕" },
    { name: "Movie Theater 🎬", emoji: "🎬" },
    { name: "Park Walk 🌳", emoji: "🌳" },
    { name: "Restaurant 🍴", emoji: "🍴" },
    { name: "Ice Cream 🍦", emoji: "🍦" },
    { name: "Beach 🏖️", emoji: "🏖️" },
    { name: "Mall 🛍️", emoji: "🛍️" },
    { name: "Sunset Point 🌅", emoji: "🌅" }
];

function drawWheel() {
    const canvas = document.getElementById('spinWheel');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2 - 10;
    
    const colors = ['#ff69b4', '#ff1493', '#ffc0cb', '#ff6b9d', '#c71585', '#ff85c1', '#ff4d94', '#ffb6d9'];
    const sliceAngle = (2 * Math.PI) / places.length;
    
    places.forEach((place, i) => {
        const startAngle = i * sliceAngle;
        const endAngle = startAngle + sliceAngle;
        
        // Draw slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.closePath();
        ctx.fillStyle = colors[i];
        ctx.fill();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 3;
        ctx.stroke();
        
        // Draw text
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(startAngle + sliceAngle / 2);
        ctx.textAlign = 'center';
        ctx.fillStyle = 'white';
        ctx.font = 'bold 16px Poppins';
        ctx.fillText(place.emoji, radius / 1.5, 5);
        ctx.restore();
    });
    
    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.strokeStyle = '#ff1493';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function spinWheel() {
    if (wheelSpinning) return;
    
    wheelSpinning = true;
    const canvas = document.getElementById('spinWheel');
    const spinBtn = document.getElementById('spinBtn');
    const resultEl = document.getElementById('spinResult');
    
    spinBtn.disabled = true;
    resultEl.textContent = '';
    
    // Random spins between 5-8 full rotations plus random angle
    const minSpins = 5;
    const maxSpins = 8;
    const spins = Math.floor(Math.random() * (maxSpins - minSpins + 1)) + minSpins;
    const randomAngle = Math.floor(Math.random() * 360);
    const totalRotation = (spins * 360) + randomAngle;
    
    canvas.style.transform = `rotate(${totalRotation}deg)`;
    
    setTimeout(() => {
        // Calculate which place was selected
        const normalizedAngle = (360 - (randomAngle % 360)) % 360;
        const sliceAngle = 360 / places.length;
        const selectedIndex = Math.floor(normalizedAngle / sliceAngle);
        const selectedPlace = places[selectedIndex];
        
        resultEl.textContent = `${selectedPlace.name} ki veldam! 💙`;
        
        setTimeout(() => {
            resultEl.textContent += "\n\nChala excited ga undi! 😊";
            setTimeout(() => {
                nextScreen(22);
            }, 2000);
        }, 1000);
        
        wheelSpinning = false;
    }, 3000);
}

// Initialize wheel when screen 15 is shown
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.id === 'screen15' && mutation.target.classList.contains('active')) {
            setTimeout(drawWheel, 100);
        }
    });
});

if (document.getElementById('screen15')) {
    observer.observe(document.getElementById('screen15'), {
        attributes: true,
        attributeFilter: ['class']
    });
}
