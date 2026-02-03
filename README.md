# 🎮 Mini Games Hub

A beautiful, modern collection of 8 browser-based mini games built with pure HTML, CSS, and JavaScript. No frameworks, no dependencies - just instant fun!

## 🕹️ Games Included

1. **⌨️ Speed Typing** - Test your typing speed and accuracy with WPM tracking
2. **🔢 Number Guessing** - Guess the secret number with smart hints
3. **✊ Rock Paper Scissors** - Classic game with score tracking
4. **🧠 Memory Match** - Match pairs of cards and test your memory
5. **⚡ Click Speed Test** - See how fast you can click in 10 seconds
6. **❌ Tic Tac Toe** - Beat the AI in this strategic classic
7. **🐍 Snake Game** - Eat, grow, and avoid hitting yourself
8. **🎨 Reaction Time** - Test your reflexes with color changes

## ✨ Features

- 🎨 **Beautiful Modern UI** - Gradient designs, smooth animations, and polished interface
- 🌙 **Dark Mode Support** - Toggle between light and dark themes
- 🔐 **User Authentication** - Login, signup, and guest mode support
- 👤 **User Profiles** - Track your stats, view achievements, and manage account
- 📊 **Score Tracking** - High scores saved per user in localStorage
- 🏆 **Leaderboards** - Compete with other players globally
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
- ⚡ **No Dependencies** - Pure vanilla JavaScript, no external libraries needed
- 🎯 **Instant Play** - No downloads, no sign-ups required (guest mode available)
- 💾 **Local Storage** - Your scores and preferences are saved automatically

## 📁 Project Structure

```
mini-games-hub/
├── index.html              # Main landing page with game cards
├── auth.html               # Login/Signup page
├── css/
│   └── style.css          # Main stylesheet with dark mode
├── js/
│   ├── main.js            # Utility functions, theme toggle, storage helpers
│   ├── auth.js            # Authentication system
│   └── home.js            # User profile and UI logic
├── games/
│   ├── typing.html        # Speed Typing Game
│   ├── number-guess.html  # Number Guessing Game
│   ├── rps.html           # Rock Paper Scissors
│   ├── memory.html        # Memory Card Match
│   ├── click-speed.html   # Click Speed Test
│   ├── tictactoe.html     # Tic Tac Toe with AI
│   ├── snake.html         # Snake Game
│   └── reaction.html      # Reaction Time Test
├── README.md              # This file
└── AUTH_GUIDE.md          # Authentication system guide
```

## 🚀 How to Use

### Option 1: Local Development

1. **Download/Clone the project**
   ```bash
   # If you have git
   git clone <repository-url>
   
   # Or download and extract the ZIP file
   ```

2. **Open in Browser**
   - Open `auth.html` for login/signup page
   - Or open `index.html` to play as guest
   - Or use a local server (optional):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js
     npx serve
     ```

3. **Create Account or Play as Guest**
   - **Sign Up**: Create a new account to save progress
   - **Login**: Access your existing account
   - **Guest Mode**: Play without account (scores not saved permanently)

4. **Start Playing!**
   - Click on any game card to start playing
   - Your scores are automatically saved to your account

### Option 2: Deploy to Web

Deploy to any static hosting service:

**GitHub Pages:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
# Enable GitHub Pages in repository settings
```

**Netlify:**
- Drag and drop the folder into Netlify
- Or connect your GitHub repository

**Vercel:**
- Import your project from GitHub
- Deploy with one click

## 🎯 Game Instructions

### Speed Typing ⌨️
- Type the displayed text as quickly and accurately as possible
- Your WPM (Words Per Minute) and accuracy are calculated
- 60-second timer

### Number Guessing 🔢
- Guess a number between 1 and 100
- Get "higher" or "lower" hints after each guess
- Try to guess in as few attempts as possible

### Rock Paper Scissors ✊
- Choose rock, paper, or scissors
- Play against the computer
- Best of unlimited rounds

### Memory Match 🧠
- Flip cards to find matching pairs
- Match all 8 pairs to win
- Timed game with move counter

### Click Speed Test ⚡
- Click as fast as you can in 10 seconds
- See your total clicks and CPS (Clicks Per Second)
- Get rated from Beginner to Legendary

### Tic Tac Toe ❌
- Classic 3x3 grid game
- Play against smart AI
- Get three in a row to win

### Snake Game 🐍
- Control the snake with arrow keys or buttons
- Eat food to grow longer
- Don't hit walls or yourself

### Reaction Time 🎨
- Wait for the screen to turn green
- Click as fast as possible
- Reaction time measured in milliseconds

## 🛠️ Customization

### Change Theme Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary: #6366f1;        /* Change primary color */
    --secondary: #8b5cf6;      /* Change secondary color */
    --accent: #ec4899;         /* Change accent color */
    /* ... more colors */
}
```

### Add New Games
1. Create new HTML file in `games/` folder
2. Copy structure from existing game
3. Add game card to `index.html`
4. Update navigation in game header

### Modify Game Difficulty
- **Typing Game**: Change text length or timer in `typing.html`
- **Number Guess**: Change range in `number-guess.html`
- **Snake Game**: Adjust `gameSpeed` in `snake.html`
- **Reaction Time**: Modify delay range in `reaction.html`

## 💾 Local Storage

The hub uses localStorage to save:
- High scores for each game
- Theme preference (light/dark)
- User preferences

Data is stored locally in the browser and persists between sessions.

## 🌐 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

Minimum requirements:
- ES6 JavaScript support
- CSS Grid support
- localStorage API

## 📱 Mobile Support

All games are fully playable on mobile devices:
- Touch controls for click-based games
- On-screen buttons for Snake game
- Responsive layouts for all screen sizes

## 🎨 Design Philosophy

- **Clean & Modern**: Gradient backgrounds, smooth animations
- **User-Friendly**: Intuitive controls, clear instructions
- **Accessible**: Good contrast ratios, readable fonts
- **Performant**: Optimized code, smooth 60fps animations

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup, Canvas API
- **CSS3**: Grid, Flexbox, Custom Properties, Animations
- **JavaScript ES6+**: Classes, Arrow functions, Local Storage API

### Key Features Implementation
- **Dark Mode**: CSS variables + localStorage
- **Animations**: CSS transitions and keyframes
- **Score Tracking**: localStorage with JSON
- **Responsive Design**: CSS Grid + Media Queries
- **Game Loops**: setInterval for Snake, animation frames for smooth rendering

## 🤝 Contributing

Want to add more games or improve existing ones?

1. Fork the repository
2. Create a new branch (`git checkout -b feature/new-game`)
3. Make your changes
4. Test thoroughly
5. Commit (`git commit -am 'Add new game'`)
6. Push (`git push origin feature/new-game`)
7. Create a Pull Request

### Ideas for New Games
- Whack-a-Mole
- Quiz Game
- 2048
- Pong
- Breakout
- Memory Simon
- Word Scramble
- Sudoku Solver

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Icons: Native emoji characters
- Fonts: System fonts for maximum compatibility
- Design inspiration: Modern game hubs and web apps

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Browser and version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

## 📞 Contact

Have questions or suggestions? Feel free to reach out!

---

**Made with ❤️ for gamers**

Enjoy the games! 🎮✨
