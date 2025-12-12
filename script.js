// Opening Cover Animation
document.getElementById('openInvitation').addEventListener('click', function() {
    const bgMusic = document.getElementById('bgMusic');
    bgMusic.play().catch(e => console.log('Audio autoplay prevented'));
    
    document.getElementById('cover').classList.add('hidden');
    document.getElementById('mainContent').classList.remove('hidden');
});

// Navigation Active State
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Music Toggle
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');

musicToggle.addEventListener('click', function() {
    if (bgMusic.paused) {
        bgMusic.play();
        this.classList.remove('paused');
    } else {
        bgMusic.pause();
        this.classList.add('paused');
    }
});

// Countdown Timer
function updateCountdown() {
    const weddingDate = new Date('2026-01-15T08:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days;
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
    }
}

const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

// Gallery Generation
const galleryGrid = document.getElementById('galleryGrid');
const galleryImages = 6;

for (let i = 1; i <= galleryImages; i++) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.innerHTML = `<img src="gallery-${i}.jpg" alt="Gallery ${i}">`;
    galleryGrid.appendChild(galleryItem);
}

// RSVP Form Handling
const rsvpForm = document.getElementById('rsvpForm');
const wishesList = document.getElementById('wishesList');

// Load wishes from localStorage
let wishes = JSON.parse(localStorage.getItem('wishes')) || [];

function displayWishes() {
    wishesList.innerHTML = '';
    wishes.forEach((wish, index) => {
        const wishItem = document.createElement('div');
        wishItem.className = 'wish-item';
        wishItem.innerHTML = `
            <div class="wish-header">
                <span class="wish-name">${wish.name}</span>
                <span class="wish-attendance">${wish.attendance === 'hadir' ? 'Hadir' : 'Tidak Hadir'}</span>
            </div>
            ${wish.message ? `<p class="wish-message">${wish.message}</p>` : ''}
        `;
        wishesList.appendChild(wishItem);
    });
}

displayWishes();

rsvpForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        attendance: document.getElementById('attendance').value,
        guests: document.getElementById('guests').value,
        message: document.getElementById('message').value
    };

    wishes.unshift(formData);
    localStorage.setItem('wishes', JSON.stringify(wishes));
    
    displayWishes();
    
    rsvpForm.reset();
    
    alert('Terima kasih! Konfirmasi Anda telah diterima.');
});

// Smooth Scroll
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
