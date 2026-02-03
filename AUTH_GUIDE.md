# 🔐 Authentication System Guide

## Overview

The Mini Games Hub now includes a complete user authentication system with:
- ✅ User Registration (Sign Up)
- ✅ User Login
- ✅ Guest Mode
- ✅ User Profiles
- ✅ Score Tracking per User
- ✅ Leaderboards
- ✅ Persistent Sessions

## Getting Started

### 1. First Time Visit

When you first open the hub:
1. You'll see the **auth.html** page
2. Choose between:
   - **Sign Up** - Create a new account
   - **Login** - Access existing account
   - **Continue as Guest** - Play without account

### 2. Creating an Account

**Sign Up Form:**
- **Username**: 3+ characters, letters/numbers/underscores only
- **Email**: Valid email address
- **Password**: Minimum 6 characters
- **Confirm Password**: Must match

**After Registration:**
- Account is created instantly
- You're redirected to login
- Your account is saved in browser localStorage

### 3. Logging In

**Login Form:**
- Enter your **email** or **username**
- Enter your **password**
- Click **Login**

**After Login:**
- Redirected to games hub
- Your profile appears in header
- Scores are tracked automatically

### 4. Guest Mode

**Features:**
- Play all games immediately
- Scores saved during session
- No account required

**Limitations:**
- Scores not permanently saved
- Can't appear on leaderboard
- Profile resets after logout

## Features

### 👤 User Profile

Click your username in the header to see:
- **Profile Info**: Avatar, username, email
- **Statistics**: Games played, total score
- **Quick Actions**: View profile, leaderboard, logout

### 📊 Profile Dashboard

Access via dropdown menu:
- **User Stats**: 
  - Games Played counter
  - Total Score accumulated
  - Games Mastered count
- **High Scores**: 
  - Best scores for each game
  - Quick view of achievements

### 🏆 Leaderboard

See top 10 players ranked by:
- Total score (all games combined)
- Games played
- Top 3 get special medals (🥇🥈🥉)

### 💾 Score Tracking

**Automatic Tracking:**
- Every game completion saves score
- High scores are updated automatically
- Total games played increments
- All data syncs with user account

**Score Features:**
- Per-game high scores
- Cumulative total score
- Games played counter
- Personal bests saved

## How It Works

### Data Storage

All user data is stored in **localStorage**:

```javascript
// Users database
{
  users: [
    {
      id: "1234567890",
      username: "player1",
      email: "player@example.com",
      password: "******", // Note: Not secure in production!
      createdAt: "2024-02-03T10:30:00Z",
      highScores: {
        "typing": 85,
        "snake": 450,
        // ... other games
      },
      gamesPlayed: 15,
      totalScore: 1250,
      avatar: "🎮"
    }
  ],
  currentUser: {
    id: "1234567890",
    username: "player1",
    email: "player@example.com",
    avatar: "🎮"
  }
}
```

### Session Management

**Login Session:**
- User info stored in `currentUser`
- Persists across page reloads
- Cleared on logout

**Auto-Login:**
- If `currentUser` exists, user is logged in
- Redirects auth page to home if logged in
- Can access all features

## File Structure

```
mini-games-hub/
├── auth.html           # Login/Signup page
├── js/
│   ├── auth.js        # Authentication logic
│   └── home.js        # Profile & UI logic
└── css/
    └── style.css      # Updated with auth styles
```

## Security Notes

⚠️ **Important**: This is a CLIENT-SIDE authentication system for demonstration purposes.

**Current Implementation:**
- ✅ Good for: Learning, demos, local use
- ❌ NOT suitable for: Production, sensitive data

**Why It's Not Secure:**
1. Passwords stored in plain text
2. All data in localStorage (client-side)
3. No encryption
4. No server validation
5. Easy to manipulate in browser

**For Production Use:**
You would need:
- Backend server (Node.js, Python, etc.)
- Database (MongoDB, PostgreSQL, etc.)
- Password hashing (bcrypt)
- JWT tokens or sessions
- HTTPS encryption
- Input sanitization
- CSRF protection

## Upgrading to Backend (Optional)

### Simple Backend with Node.js

If you want to add a real backend:

```javascript
// server.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

// Signup endpoint
app.post('/api/signup', async (req, res) => {
  const { username, email, password } = req.body;
  
  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  
  // Save to database
  // ... database logic
  
  res.json({ success: true });
});

// Login endpoint
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  // Find user in database
  // ... database logic
  
  // Verify password
  const valid = await bcrypt.compare(password, user.password);
  
  if (valid) {
    const token = jwt.sign({ id: user.id }, 'secret');
    res.json({ token });
  }
});

app.listen(3000);
```

## Customization

### Change Avatar System

Edit in `auth.js`:
```javascript
const newUser = {
  // ... other fields
  avatar: '🎮' // Change default avatar
};
```

Or add avatar selection during signup!

### Add More User Fields

Extend user object:
```javascript
const newUser = {
  id: Date.now().toString(),
  username: username,
  email: email,
  password: password,
  // Add new fields:
  firstName: '',
  lastName: '',
  country: '',
  favoriteGame: '',
  joinDate: new Date().toISOString()
};
```

### Custom Score Calculations

Modify in `auth.js`:
```javascript
function updateUserScore(game, score) {
  // Add weighted scores
  const weight = gameWeights[game] || 1;
  users[userIndex].totalScore += (score * weight);
  
  // Add achievements
  if (score > 1000) {
    users[userIndex].achievements.push('high_scorer');
  }
}
```

## Troubleshooting

### Can't Login
- Check username/email spelling
- Verify password is correct
- Try signing up again if account lost
- Clear browser cache and localStorage

### Scores Not Saving
- Make sure you're logged in (not guest)
- Check if localStorage is enabled
- Don't use incognito/private mode
- Check browser console for errors

### Lost Account Data
- localStorage data can be cleared
- Export your data before clearing cache
- Consider adding cloud backup in future

### Profile Not Showing
- Refresh the page
- Check browser console (F12)
- Verify `home.js` is loaded
- Check if `currentUser` exists in localStorage

## Tips & Best Practices

### For Users:
1. **Remember Credentials**: Write down username/password
2. **Guest Mode**: Use for quick play, not long-term
3. **Regular Accounts**: Create account to save progress
4. **Compete**: Check leaderboard regularly

### For Developers:
1. **Test Thoroughly**: Test all auth flows
2. **Add Validation**: More input validation
3. **Error Handling**: Better error messages
4. **UX Improvements**: Loading states, animations
5. **Backend Integration**: Move to server for production

## Future Enhancements

### Possible Features:
- 🔐 Password reset via email
- 👥 Social login (Google, Facebook)
- 🎨 Custom avatars upload
- 🏅 Achievement system
- 📧 Email verification
- 🔔 Notifications
- 👫 Friend system
- 💬 Chat/comments
- 📊 Detailed statistics
- 🎯 Challenges/tournaments

## Support

If you encounter issues:
1. Check browser console (F12) for errors
2. Verify all files are present
3. Check localStorage in DevTools
4. Clear cache and try again
5. Read error messages carefully

## Demo Accounts

For testing, you can create demo accounts:
- Username: `demo1`, Password: `demo123`
- Username: `tester`, Password: `test123`
- Username: `player1`, Password: `player123`

---

**Ready to play?** 🎮

Open `auth.html` to get started or `index.html` to play as guest!

---

Made with ❤️ | Client-side demo authentication
