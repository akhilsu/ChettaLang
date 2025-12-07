# 🔥 ChettaLang - Code Like a Malayali!

[![GitHub stars](https://img.shields.io/github/stars/akhilsu/ChettaLang?style=social)](https://github.com/akhilsu/ChettaLang/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/akhilsu/ChettaLang?style=social)](https://github.com/akhilsu/ChettaLang/network/members)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**ChettaLang** is a fun, Malayalam-inspired programming language that lets you code with Malayalam keywords! Inspired by [BhaiLang](https://github.com/DulLabs/bhai-lang), ChettaLang brings the joy of coding to Malayalam speakers worldwide.

🌐 **[Try it online!](https://akhilsu.github.io/ChettaLang)** | 📖 **[Documentation](#syntax-guide)** | 🎯 **[Examples](#examples)**

## 🌟 Features

- ✨ **Malayalam-inspired keywords** - Code in your language!
- 🚀 **Browser-based interpreter** - No installation required
- 💻 **Interactive IDE** - Write, run, and debug instantly
- 📚 **Rich examples** - Learn from pre-built programs
- 🎨 **Beautiful UI** - Modern, responsive design
- 🔥 **GitHub Pages ready** - Deploy in minutes

## 🎯 Quick Start

### Online (Recommended)

Visit **[akhilsu.github.io/ChettaLang](https://akhilsu.github.io/ChettaLang)** and start coding immediately!

### Local Development

```bash
# Clone the repository
git clone https://github.com/akhilsu/ChettaLang.git
cd ChettaLang

# Open in browser
# Simply open index.html in your browser
# Or use a local server:
python -m http.server 8000
# Then visit http://localhost:8000
```

## 📝 Syntax Guide

### Hello World

```javascript
para("Hello, World!")
para("Namaskaram, Lokam! 🙏")
```

### Variables

```javascript
sookshikku name = "Chetta"
sookshikku age = 25
para(name)
para(age)
```

### User Input

```javascript
sookshikku name = chodikku("What is your name?")
para("Hello, ")
para(name)
```

### Conditional Statements

```javascript
sookshikku score = 85

aanel(score >= 90) {
    para("Adipoli! Grade A!")
} allengil {
    para("Keep trying!")
}
```

### Loops

```javascript
pravarthikku(sookshikku i = 1, i <= 5, i = i + 1) {
    para(i)
}
```

### Arithmetic Operations

```javascript
sookshikku a = 10
sookshikku b = 5

para(a + b)  # Addition
para(a - b)  # Subtraction
para(a * b)  # Multiplication
para(a / b)  # Division
```

## 🔑 Keywords Reference

| ChettaLang | English | Description |
|------------|---------|-------------|
| `para` | print | Print output |
| `chodikku` | ask/input | Get user input |
| `sookshikku` | store | Declare variable |
| `aanel` | if | Conditional statement |
| `allengil` | else | Else statement |
| `pravarthikku` | loop | For loop |
| `sathyam` | true | Boolean true |
| `asathyam` | false | Boolean false |

## 🎨 Examples

### Example 1: Greeting

```javascript
sookshikku name = chodikku("Per enthaanu?")
para("Namaskaram, ")
para(name)
para("! Sukhamaano?")
```

### Example 2: Number Checker

```javascript
sookshikku num = chodikku("Enter a number:")

aanel(num > 0) {
    para("Positive number!")
} allengil {
    aanel(num < 0) {
        para("Negative number!")
    } allengil {
        para("Zero!")
    }
}
```

### Example 3: Multiplication Table

```javascript
sookshikku n = chodikku("Which table?")
para("Multiplication table of ")
para(n)

pravarthikku(sookshikku i = 1, i <= 10, i = i + 1) {
    para(n * i)
}
```

### Example 4: Simple Calculator

```javascript
para("ChettaLang Calculator")

sookshikku a = chodikku("First number:")
sookshikku b = chodikku("Second number:")

para("Sum: ")
para(a + b)

para("Difference: ")
para(a - b)

para("Product: ")
para(a * b)

para("Quotient: ")
para(a / b)
```

## 🚀 Deploying to GitHub Pages

1. **Create a GitHub repository** named `ChettaLang`

2. **Upload all files** to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: ChettaLang"
   git branch -M main
   git remote add origin https://github.com/akhilsu/ChettaLang.git
   git push -u origin main
   ```

3. **Push to GitHub**:
   - Go to your repository settings
   - Navigate to "Pages" section
   - Under "Source", select "main" branch
   - Select root folder (`/`)
   - Click "Save"

4. **Access your site**:
   - Visit `https://akhilsu.github.io/ChettaLang`
   - Your ChettaLang interpreter is now live! 🎉

## 📂 Project Structure

```
ChettaLang/
├── index.html          # Main HTML file
├── styles.css          # Styling
├── app.js             # Application logic
├── src/
│   ├── lexer.js       # Tokenizer
│   ├── parser.js      # Parser (AST builder)
│   ├── interpreter.js # Code executor
│   └── chettalang.js  # Main language class
├── examples/          # Example programs
├── README.md          # Documentation
└── LICENSE            # MIT License
```

## 🛠️ How It Works

ChettaLang is a complete interpreter built with vanilla JavaScript:

1. **Lexer** - Converts ChettaLang code into tokens
2. **Parser** - Builds an Abstract Syntax Tree (AST) from tokens
3. **Interpreter** - Executes the AST and produces output

The interpreter runs entirely in your browser - no backend required!

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Ideas for Contribution

- 🌟 Add more Malayalam keywords
- 🎨 Improve the UI/UX
- 📚 Add more examples
- 🐛 Fix bugs
- 📖 Improve documentation
- 🔧 Add new language features (functions, arrays, etc.)

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💡 Inspiration

ChettaLang is inspired by:
- [BhaiLang](https://github.com/DulLabs/bhai-lang) - Hindi programming language
- The amazing Malayalam developer community
- The desire to make programming more accessible and fun!

## 🙏 Acknowledgments

- Thanks to the BhaiLang team for the inspiration
- The Malayalam developer community
- All contributors and supporters

## 📞 Contact

- **GitHub**: [@akhilsu](https://github.com/akhilsu)
- **Issues**: [GitHub Issues](https://github.com/akhilsu/ChettaLang/issues)

## 🎉 Make It Viral!

Help ChettaLang reach more Malayalam developers:

1. ⭐ Star this repository
2. 🔀 Fork and share
3. 🐦 Tweet about it with #ChettaLang
4. 📱 Share on social media
5. 👥 Tell your developer friends

---

<p align="center">
Made with ❤️ for Malayalam developers<br>
പടച്ചോനേ! Let's code! 💪
</p>

<p align="center">
<a href="https://akhilsu.github.io/ChettaLang">Try ChettaLang Now!</a>
</p>
