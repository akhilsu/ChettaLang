# ChettaLang Feature Showcase

## 🌟 Language Features

### ✅ Implemented Features

#### 1. Print Statements
```javascript
para("Hello, World!")
para("Namaskaram, Lokam!")
```

#### 2. Variables
```javascript
sookshikku name = "Chetta"
sookshikku age = 25
sookshikku pi = 3.14159
```

#### 3. Arithmetic Operations
```javascript
sookshikku a = 10
sookshikku b = 5
para(a + b)  # 15
para(a - b)  # 5
para(a * b)  # 50
para(a / b)  # 2
```

#### 4. User Input
```javascript
sookshikku name = chodikku("Your name?")
para(name)
```

#### 5. Conditional Statements
```javascript
aanel(age >= 18) {
    para("Adult")
} allengil {
    para("Minor")
}
```

#### 6. Nested Conditions
```javascript
aanel(score >= 90) {
    para("A Grade")
} allengil {
    aanel(score >= 75) {
        para("B Grade")
    } allengil {
        para("C Grade")
    }
}
```

#### 7. Loops
```javascript
pravarthikku(sookshikku i = 1, i <= 10, i = i + 1) {
    para(i)
}
```

#### 8. Comparison Operators
```javascript
x == y  # Equal to
x != y  # Not equal to
x < y   # Less than
x > y   # Greater than
x <= y  # Less than or equal
x >= y  # Greater than or equal
```

#### 9. Comments
```javascript
# This is a comment
para("This runs")  # Inline comment
```

#### 10. String and Number Literals
```javascript
sookshikku str = "Hello"
sookshikku num = 42
sookshikku decimal = 3.14
```

---

## 🎯 Example Programs

### Program 1: Age Checker
```javascript
# Age verification program
para("Age Verification System")

sookshikku age = chodikku("Enter your age:")

aanel(age >= 18) {
    para("You can vote! 🗳️")
    para("You are an adult.")
} allengil {
    para("You cannot vote yet.")
    sookshikku yearsLeft = 18 - age
    para("Wait ")
    para(yearsLeft)
    para(" more years!")
}
```

### Program 2: Temperature Checker
```javascript
# Temperature status checker
sookshikku temp = chodikku("Temperature in Celsius:")

aanel(temp > 35) {
    para("It's HOT! 🔥")
} allengil {
    aanel(temp > 25) {
        para("Pleasant weather ☀️")
    } allengil {
        aanel(temp > 15) {
            para("It's cool 🌤️")
        } allengil {
            para("It's COLD! ❄️")
        }
    }
}
```

### Program 3: Sum Calculator
```javascript
# Calculate sum of first N natural numbers
para("Sum of Natural Numbers")

sookshikku n = chodikku("How many numbers?")
sookshikku sum = 0

pravarthikku(sookshikku i = 1, i <= n, i = i + 1) {
    sum = sum + i
}

para("Sum of first ")
para(n)
para(" numbers is: ")
para(sum)
```

### Program 4: Pattern Printer
```javascript
# Print a pattern of numbers
para("Number Pattern:")

pravarthikku(sookshikku row = 1, row <= 5, row = row + 1) {
    pravarthikku(sookshikku col = 1, col <= row, col = col + 1) {
        para(col)
    }
}
```

### Program 5: Grade Calculator
```javascript
# Calculate grade from marks
para("Grade Calculator")

sookshikku marks = chodikku("Enter your marks (0-100):")

aanel(marks >= 90) {
    para("Grade: A+ 🌟")
    para("Outstanding!")
} allengil {
    aanel(marks >= 80) {
        para("Grade: A 🎉")
        para("Excellent!")
    } allengil {
        aanel(marks >= 70) {
            para("Grade: B+ 👍")
            para("Very Good!")
        } allengil {
            aanel(marks >= 60) {
                para("Grade: B 😊")
                para("Good!")
            } allengil {
                aanel(marks >= 50) {
                    para("Grade: C 📚")
                    para("Pass!")
                } allengil {
                    para("Grade: F ❌")
                    para("Failed. Try again!")
                }
            }
        }
    }
}
```

---

## 🚀 Future Features (Roadmap)

### Version 1.1 (Planned)
- [ ] Functions (`function`, `kodukku` for return)
- [ ] Arrays/Lists
- [ ] While loops
- [ ] Break and continue
- [ ] String methods

### Version 1.2 (Planned)
- [ ] Objects/Dictionaries
- [ ] File I/O operations
- [ ] Error handling (try-catch)
- [ ] More math functions
- [ ] Random numbers

### Version 2.0 (Future)
- [ ] Classes and OOP
- [ ] Modules/Imports
- [ ] Advanced data structures
- [ ] Standard library
- [ ] Package manager

---

## 🎨 IDE Features

### Current Features
- ✅ Syntax-aware code editor
- ✅ Line numbers
- ✅ Run button with keyboard shortcut
- ✅ Clear editor button
- ✅ Output console
- ✅ Example programs dropdown
- ✅ Interactive input dialogs
- ✅ Error messages
- ✅ Responsive design
- ✅ Beautiful UI with gradients

### Planned IDE Features
- [ ] Syntax highlighting
- [ ] Auto-completion
- [ ] Error highlighting
- [ ] Code formatting
- [ ] Save/Load code
- [ ] Share code via URL
- [ ] Dark/Light theme
- [ ] Font size controls
- [ ] Export code
- [ ] Print output

---

## 📊 Language Comparison

### ChettaLang vs JavaScript

| ChettaLang | JavaScript |
|------------|------------|
| `para("Hello")` | `console.log("Hello")` |
| `sookshikku x = 10` | `let x = 10` |
| `chodikku("Name?")` | `prompt("Name?")` |
| `aanel(x > 5) {}` | `if(x > 5) {}` |
| `allengil {}` | `else {}` |
| `pravarthikku(...)` | `for(...)` |

### ChettaLang vs Python

| ChettaLang | Python |
|------------|--------|
| `para("Hello")` | `print("Hello")` |
| `sookshikku x = 10` | `x = 10` |
| `chodikku("Name?")` | `input("Name?")` |
| `aanel(x > 5) {}` | `if x > 5:` |
| `allengil {}` | `else:` |
| `pravarthikku(...)` | `for i in range(...):` |

---

## 🎓 Educational Use Cases

### Perfect For:
1. **Learning Programming Basics**
   - Variables and data types
   - Control flow
   - Loops and iteration
   - Input/Output

2. **Teaching in Malayalam**
   - Students comfortable with Malayalam
   - Makes programming less intimidating
   - Familiar terminology

3. **Fun Projects**
   - Games and quizzes
   - Calculators
   - Pattern generators
   - Simple simulations

4. **Community Building**
   - Malayalam tech community
   - Local workshops
   - College events
   - Hackathons

---

## 🔥 Why ChettaLang is Special

1. **Cultural Connection** - Uses Malayalam words
2. **Easy to Learn** - Simple syntax
3. **Browser-Based** - No installation
4. **Open Source** - Free and modifiable
5. **Community Driven** - Built for Malayalam developers
6. **Fun** - Makes coding enjoyable
7. **Educational** - Great for teaching
8. **Viral Potential** - Unique and shareable

---

## 📈 Success Metrics

### Goals
- [ ] 100+ GitHub stars
- [ ] 1000+ website visits
- [ ] 50+ contributors
- [ ] Featured in tech blogs
- [ ] Used in workshops
- [ ] Active community

### Track Progress
- GitHub stars and forks
- Website analytics
- Social media engagement
- Community contributions
- Workshop adoptions

---

<p align="center">
<strong>ChettaLang - Code Like a Malayali! 🔥</strong><br>
പടച്ചോനേ! Let's revolutionize Malayalam programming! 💪
</p>
