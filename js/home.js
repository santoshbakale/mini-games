// ==================== HOME PAGE USER PROFILE ====================

// Check if user is logged in, if not redirect to auth page
// Comment this line if you want to allow guest access without redirect
// requireAuth();

// Display user profile in header
function displayUserProfile() {
    const userProfileDiv = document.getElementById('userProfile');
    const currentUser = getCurrentUser();
    
    if (!currentUser) {
        // Show login button if not logged in
        userProfileDiv.innerHTML = `
            <a href="auth.html" class="login-btn">Login / Sign Up</a>
        `;
        return;
    }
    
    const stats = getUserStats();
    const isGuest = currentUser.isGuest;
    
    userProfileDiv.innerHTML = `
        <div class="user-menu-container">
            <button class="user-menu-btn" onclick="toggleUserMenu()">
                <span class="user-avatar">${currentUser.avatar}</span>
                <span class="user-name">${currentUser.username}</span>
                <span class="user-arrow">▼</span>
            </button>
            <div class="user-dropdown" id="userDropdown">
                <div class="user-dropdown-header">
                    <div class="user-dropdown-avatar">${currentUser.avatar}</div>
                    <div class="user-dropdown-info">
                        <div class="user-dropdown-name">${currentUser.username}</div>
                        ${!isGuest ? `<div class="user-dropdown-email">${currentUser.email}</div>` : '<div class="user-dropdown-guest">Guest Mode</div>'}
                    </div>
                </div>
                <div class="user-dropdown-stats">
                    <div class="stat-item">
                        <div class="stat-label">Games Played</div>
                        <div class="stat-value">${stats.gamesPlayed}</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-label">Total Score</div>
                        <div class="stat-value">${stats.totalScore}</div>
                    </div>
                </div>
                ${isGuest ? `
                    <a href="auth.html" class="dropdown-item">
                        <span>📝</span> Create Account
                    </a>
                ` : `
                    <button class="dropdown-item" onclick="showProfile()">
                        <span>👤</span> My Profile
                    </button>
                `}
                <button class="dropdown-item" onclick="showLeaderboard()">
                    <span>🏆</span> Leaderboard
                </button>
                <div class="dropdown-divider"></div>
                <button class="dropdown-item logout" onclick="handleLogout()">
                    <span>🚪</span> Logout
                </button>
            </div>
        </div>
    `;
}

// Toggle user dropdown menu
let userMenuOpen = false;
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    userMenuOpen = !userMenuOpen;
    
    if (userMenuOpen) {
        dropdown.classList.add('show');
    } else {
        dropdown.classList.remove('show');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (userMenuOpen && !e.target.closest('.user-menu-container')) {
        toggleUserMenu();
    }
});

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        logoutUser();
    }
}

// Show user profile modal
function showProfile() {
    const currentUser = getCurrentUser();
    const stats = getUserStats();
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content profile-modal">
            <button class="modal-close" onclick="closeModal()">&times;</button>
            <div class="profile-header">
                <div class="profile-avatar-large">${currentUser.avatar}</div>
                <h2 class="profile-name">${currentUser.username}</h2>
                <p class="profile-email">${currentUser.email}</p>
            </div>
            
            <div class="profile-stats">
                <div class="profile-stat-card">
                    <div class="profile-stat-icon">🎮</div>
                    <div class="profile-stat-value">${stats.gamesPlayed}</div>
                    <div class="profile-stat-label">Games Played</div>
                </div>
                <div class="profile-stat-card">
                    <div class="profile-stat-icon">⭐</div>
                    <div class="profile-stat-value">${stats.totalScore}</div>
                    <div class="profile-stat-label">Total Score</div>
                </div>
                <div class="profile-stat-card">
                    <div class="profile-stat-icon">🏆</div>
                    <div class="profile-stat-value">${Object.keys(stats.highScores).length}</div>
                    <div class="profile-stat-label">Games Mastered</div>
                </div>
            </div>
            
            <div class="profile-highscores">
                <h3 class="profile-section-title">🎯 High Scores</h3>
                <div class="highscore-list">
                    ${Object.keys(stats.highScores).length > 0 ? 
                        Object.entries(stats.highScores).map(([game, score]) => `
                            <div class="highscore-item">
                                <span class="highscore-game">${getGameName(game)}</span>
                                <span class="highscore-score">${score}</span>
                            </div>
                        `).join('') 
                        : '<p class="no-scores">No high scores yet. Start playing to set records!</p>'
                    }
                </div>
            </div>
            
            <button class="btn btn-secondary" onclick="closeModal()" style="width: 100%; margin-top: 20px;">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

// Show leaderboard
function showLeaderboard() {
    const users = getUsers().filter(u => !u.isGuest);
    const sortedUsers = users.sort((a, b) => b.totalScore - a.totalScore).slice(0, 10);
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content leaderboard-modal">
            <button class="modal-close" onclick="closeModal()">&times;</button>
            <h2 class="modal-title">🏆 Top Players</h2>
            
            <div class="leaderboard-list">
                ${sortedUsers.length > 0 ? 
                    sortedUsers.map((user, index) => `
                        <div class="leaderboard-item ${index < 3 ? 'top-' + (index + 1) : ''}">
                            <div class="leaderboard-rank">
                                ${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '#' + (index + 1)}
                            </div>
                            <div class="leaderboard-avatar">${user.avatar}</div>
                            <div class="leaderboard-info">
                                <div class="leaderboard-name">${user.username}</div>
                                <div class="leaderboard-games">${user.gamesPlayed} games played</div>
                            </div>
                            <div class="leaderboard-score">${user.totalScore}</div>
                        </div>
                    `).join('')
                    : '<p class="no-data">No players yet. Be the first to play!</p>'
                }
            </div>
            
            <button class="btn btn-secondary" onclick="closeModal()" style="width: 100%; margin-top: 20px;">
                Close
            </button>
        </div>
    `;
    
    document.body.appendChild(modal);
    setTimeout(() => modal.classList.add('show'), 10);
}

// Close modal
function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

// Get game display name
function getGameName(gameId) {
    const names = {
        'typing': '⌨️ Speed Typing',
        'number-guess': '🔢 Number Guessing',
        'rps': '✊ Rock Paper Scissors',
        'memory': '🧠 Memory Match',
        'click-speed': '⚡ Click Speed',
        'tictactoe': '❌ Tic Tac Toe',
        'snake': '🐍 Snake Game',
        'reaction': '🎨 Reaction Time'
    };
    return names[gameId] || gameId;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    displayUserProfile();
});
