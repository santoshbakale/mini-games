// ==================== THEME TOGGLE ====================
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle?.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    if (themeToggle) {
        themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
    }
}

// ==================== GAME NAVIGATION ====================
function openGame(gameName) {
    window.location.href = `games/${gameName}.html`;
}

// ==================== LOCAL STORAGE HELPERS ====================
function saveHighScore(game, score) {
    const highScores = JSON.parse(localStorage.getItem('highScores') || '{}');
    if (!highScores[game] || score > highScores[game]) {
        highScores[game] = score;
        localStorage.setItem('highScores', JSON.stringify(highScores));
        return true; // New high score!
    }
    return false;
}

function getHighScore(game) {
    const highScores = JSON.parse(localStorage.getItem('highScores') || '{}');
    return highScores[game] || 0;
}

// ==================== ANIMATIONS ====================
document.addEventListener('DOMContentLoaded', () => {
    // Animate game cards on scroll
    const cards = document.querySelectorAll('.game-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(card);
    });
});
