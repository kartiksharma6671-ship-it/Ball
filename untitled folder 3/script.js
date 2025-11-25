const ball = document.getElementById('ball');
let velocityY = 0;
let positionY = 0;
let gravity = 0.5;
let bounce = -0.7;
let isBouncing = false;

// Initial position
positionY = window.innerHeight / 2 - 25;
ball.style.top = positionY + 'px';

function bounceBall() {
    if (!isBouncing) return;
    
    // Apply gravity
    velocityY += gravity;
    positionY += velocityY;
    
    // Bounce when hitting the bottom
    if (positionY > window.innerHeight - 50) {
        positionY = window.innerHeight - 50;
        velocityY *= bounce;
        
        // Stop the animation when the bounce is very small
        if (Math.abs(velocityY) < 0.5) {
            isBouncing = false;
            return;
        }
    }
    
    // Update ball position
    ball.style.top = positionY + 'px';
    
    // Continue the animation
    requestAnimationFrame(bounceBall);
}

// Click event to make the ball bounce
ball.addEventListener('click', () => {
    if (!isBouncing) {
        isBouncing = true;
        velocityY = -15; // Initial upward velocity
        bounceBall();
    }
});

// Make ball draggable
let isDragging = false;
let offsetX, offsetY;

ball.addEventListener('mousedown', (e) => {
    isDragging = true;
    isBouncing = false;
    offsetX = e.clientX - ball.getBoundingClientRect().left;
    offsetY = e.clientY - ball.getBoundingClientRect().top;
    ball.style.cursor = 'grabbing';
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    
    positionY = e.clientY - offsetY;
    ball.style.top = positionY + 'px';
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    ball.style.cursor = 'pointer';
    
    // When released, let the ball fall
    if (positionY < window.innerHeight - 50) {
        isBouncing = true;
        velocityY = 0; // Reset velocity for natural fall
        bounceBall();
    }
});

// Handle window resize
window.addEventListener('resize', () => {
    if (positionY > window.innerHeight - 50) {
        positionY = window.innerHeight - 50;
        ball.style.top = positionY + 'px';
    }
});
