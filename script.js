function createSnowflakes() {
    const snowContainer = document.getElementById('snow-container');
    const snowflakeCount = 50;

    for (let i = 0; i < snowflakeCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.textContent = '❄';
        
        // Random positioning and animation properties
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 5 + 's'; // 5-8 seconds
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px'; // 10-20px size
        snowflake.style.opacity = Math.random() * 0.5 + 0.3;

        snowContainer.appendChild(snowflake);
    }
}

function openGift() {
    const present = document.querySelector('.present');
    const content = document.getElementById('card-content');
    
    // Only open if not already open
    if (!present.classList.contains('open')) {
        present.classList.add('open');
        content.classList.add('visible');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createSnowflakes();
});
