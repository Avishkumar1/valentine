document.addEventListener('DOMContentLoaded', () => {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    const questionBox = document.getElementById('question-box');
    const successBox = document.getElementById('success-box');
    const backgroundContainer = document.getElementById('background-hearts');
    const graffitiContainer = document.getElementById('graffiti-container');

    // --- Floating Hearts Background ---
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';
        
        // Randomize properties
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 5 + 10 + 's'; // 10-15s
        heart.style.fontSize = Math.random() * 2 + 1 + 'rem'; // 1-3rem
        
        backgroundContainer.appendChild(heart);

        // Cleanup
        setTimeout(() => {
            heart.remove();
        }, 15000);
    }

    // Spawn hearts periodically
    setInterval(createHeart, 500);


    // --- No Button Logic ---
    function moveNoButton() {
        // Calculate random position within viewport
        const buttonWidth = noBtn.offsetWidth;
        const buttonHeight = noBtn.offsetHeight;
        
        // Ensure it doesn't go off screen
        const maxX = window.innerWidth - buttonWidth - 20;
        const maxY = window.innerHeight - buttonHeight - 20;
        const minX = 20;
        const minY = 20;

        const randomX = Math.random() * (maxX - minX) + minX;
        const randomY = Math.random() * (maxY - minY) + minY;

        // Apply new position
        noBtn.style.position = 'fixed'; // Switch to fixed on first move
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
        
        // Rotate random for effect
        const randomRotation = Math.random() * 40 - 20; // -20 to 20 deg
        noBtn.style.transform = `rotate(${randomRotation}deg)`;
    }

    // Move on hover (desktop)
    noBtn.addEventListener('mouseover', moveNoButton);
    
    // Move on touch (mobile) - try to prevent tap
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click
        moveNoButton();
    });
    
    // Just in case click happens
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton();
    });


    // --- Yes Button Logic ---
    yesBtn.addEventListener('click', () => {
        questionBox.style.display = 'none'; // Hide question
        successBox.classList.remove('hidden'); // Show success
        
        // Trigger Graffiti Explosion
        spawnGraffiti();
    });


    // --- Graffiti Logic ---
    const graffitiWords = ["XOXO", "LOVE", "MINE", "<3", "FOREVER", "CUTIE", "TRUE LOVE", "MWAH!"];
    const colors = ["#ff006e", "#3a86ff", "#8338ec", "#ffbe0b", "#fb5607"];

    function spawnGraffiti() {
        // Create random graffiti texts
        for(let i=0; i<30; i++) {
            setTimeout(() => {
                const text = document.createElement('div');
                text.classList.add('graffiti-text');
                text.innerText = graffitiWords[Math.floor(Math.random() * graffitiWords.length)];
                
                // Random Style
                text.style.color = colors[Math.floor(Math.random() * colors.length)];
                text.style.fontSize = Math.random() * 3 + 1.5 + 'rem';
                text.style.left = Math.random() * 90 + '%';
                text.style.top = Math.random() * 90 + '%';
                text.style.transform = `rotate(${Math.random() * 360}deg) scale(0)`;
                text.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                
                graffitiContainer.appendChild(text);

                // Animate in
                requestAnimationFrame(() => {
                    text.style.transform = `rotate(${Math.random() * 90 - 45}deg) scale(1)`;
                });
            }, i * 100); // Stagger appearance
        }
    }
});
