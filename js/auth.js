// ==================== AUTHENTICATION SYSTEM ====================

// Initialize users database in localStorage
function initUsersDB() {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
}

// Get all users
function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

// Save users
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Get current logged-in user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

// Save current user
function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

// Logout user
function logoutUser() {
    localStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}

// ==================== TAB SWITCHING ====================
function switchTab(tab) {
    const tabs = document.querySelectorAll('.auth-tab');
    const forms = document.querySelectorAll('.auth-form');
    
    tabs.forEach(t => t.classList.remove('active'));
    forms.forEach(f => f.classList.remove('active'));
    
    if (tab === 'login') {
        tabs[0].classList.add('active');
        document.getElementById('loginForm').classList.add('active');
    } else {
        tabs[1].classList.add('active');
        document.getElementById('signupForm').classList.add('active');
    }
    
    clearErrors();
}

// ==================== PASSWORD TOGGLE ====================
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const btn = input.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁️';
    }
}

// ==================== ERROR HANDLING ====================
function showError(inputId, message) {
    const errorElement = document.getElementById(inputId + 'Error');
    const inputElement = document.getElementById(inputId);
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
    inputElement.style.borderColor = 'var(--danger)';
}

function clearErrors() {
    const errors = document.querySelectorAll('.form-error');
    const inputs = document.querySelectorAll('.form-input');
    
    errors.forEach(error => {
        error.classList.remove('show');
        error.textContent = '';
    });
    
    inputs.forEach(input => {
        input.style.borderColor = '';
    });
}

function showSuccess(message) {
    const successElement = document.getElementById('successMessage');
    successElement.textContent = message;
    successElement.classList.add('show');
    
    setTimeout(() => {
        successElement.classList.remove('show');
    }, 3000);
}

// ==================== VALIDATION ====================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateUsername(username) {
    return username.length >= 3 && /^[a-zA-Z0-9_]+$/.test(username);
}

function validatePassword(password) {
    return password.length >= 6;
}

// ==================== SIGNUP HANDLER ====================
function handleSignup(event) {
    event.preventDefault();
    clearErrors();
    
    const username = document.getElementById('signupUsername').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    
    let hasError = false;
    
    // Validate username
    if (!validateUsername(username)) {
        showError('signupUsername', 'Username must be at least 3 characters and contain only letters, numbers, and underscores');
        hasError = true;
    }
    
    // Validate email
    if (!validateEmail(email)) {
        showError('signupEmail', 'Please enter a valid email address');
        hasError = true;
    }
    
    // Validate password
    if (!validatePassword(password)) {
        showError('signupPassword', 'Password must be at least 6 characters long');
        hasError = true;
    }
    
    // Check password match
    if (password !== confirmPassword) {
        showError('signupConfirmPassword', 'Passwords do not match');
        hasError = true;
    }
    
    if (hasError) return;
    
    // Check if user already exists
    const users = getUsers();
    const existingUser = users.find(u => 
        u.email.toLowerCase() === email.toLowerCase() || 
        u.username.toLowerCase() === username.toLowerCase()
    );
    
    if (existingUser) {
        if (existingUser.email.toLowerCase() === email.toLowerCase()) {
            showError('signupEmail', 'This email is already registered');
        } else {
            showError('signupUsername', 'This username is already taken');
        }
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        username: username,
        email: email,
        password: password, // In production, this should be hashed!
        createdAt: new Date().toISOString(),
        highScores: {},
        gamesPlayed: 0,
        totalScore: 0,
        avatar: '🎮'
    };
    
    users.push(newUser);
    saveUsers(users);
    
    showSuccess('Account created successfully! You can now login.');
    
    // Clear form
    document.getElementById('signupForm').reset();
    
    // Switch to login tab after 1.5 seconds
    setTimeout(() => {
        switchTab('login');
        document.getElementById('loginEmail').value = username;
    }, 1500);
}

// ==================== LOGIN HANDLER ====================
function handleLogin(event) {
    event.preventDefault();
    clearErrors();
    
    const emailOrUsername = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    if (!emailOrUsername) {
        showError('loginEmail', 'Please enter your email or username');
        return;
    }
    
    if (!password) {
        showError('loginPassword', 'Please enter your password');
        return;
    }
    
    // Find user
    const users = getUsers();
    const user = users.find(u => 
        u.email.toLowerCase() === emailOrUsername.toLowerCase() || 
        u.username.toLowerCase() === emailOrUsername.toLowerCase()
    );
    
    if (!user) {
        showError('loginEmail', 'User not found');
        return;
    }
    
    if (user.password !== password) {
        showError('loginPassword', 'Incorrect password');
        return;
    }
    
    // Login successful
    const userSession = {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        loginTime: new Date().toISOString()
    };
    
    setCurrentUser(userSession);
    
    // Redirect to home
    window.location.href = 'index.html';
}

// ==================== GUEST MODE ====================
function continueAsGuest() {
    const guestUser = {
        id: 'guest',
        username: 'Guest',
        email: null,
        avatar: '👤',
        isGuest: true,
        loginTime: new Date().toISOString()
    };
    
    setCurrentUser(guestUser);
    window.location.href = 'index.html';
}

// ==================== CHECK AUTH STATUS ====================
function checkAuth() {
    const currentUser = getCurrentUser();
    
    // If on auth page and already logged in, redirect to home
    if (window.location.pathname.includes('auth.html') && currentUser) {
        window.location.href = 'index.html';
    }
    
    return currentUser;
}

// ==================== REQUIRE AUTH ====================
function requireAuth() {
    const currentUser = getCurrentUser();
    
    if (!currentUser && !window.location.pathname.includes('auth.html')) {
        window.location.href = 'auth.html';
        return false;
    }
    
    return true;
}

// ==================== UPDATE USER SCORE ====================
function updateUserScore(game, score) {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.isGuest) return;
    
    const users = getUsers();
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    
    if (userIndex !== -1) {
        // Update high score for this game
        if (!users[userIndex].highScores[game] || score > users[userIndex].highScores[game]) {
            users[userIndex].highScores[game] = score;
        }
        
        // Update games played and total score
        users[userIndex].gamesPlayed++;
        users[userIndex].totalScore += score;
        
        saveUsers(users);
    }
}

// ==================== GET USER STATS ====================
function getUserStats() {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.isGuest) {
        return {
            gamesPlayed: 0,
            totalScore: 0,
            highScores: {}
        };
    }
    
    const users = getUsers();
    const user = users.find(u => u.id === currentUser.id);
    
    return {
        gamesPlayed: user?.gamesPlayed || 0,
        totalScore: user?.totalScore || 0,
        highScores: user?.highScores || {}
    };
}

// ==================== INITIALIZE ====================
initUsersDB();
checkAuth();
