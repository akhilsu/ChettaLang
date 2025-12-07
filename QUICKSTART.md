# Quick Start Guide - ChettaLang

## For Complete Beginners 🌱

### What is ChettaLang?

ChettaLang is a fun programming language that uses Malayalam-inspired words. Instead of writing `print("Hello")`, you write `para("Hello")`!

### How to Use (Online - Easiest!)

1. Visit: `https://akhilsu.github.io/ChettaLang`
2. Type your code in the editor
3. Click "▶ Run Code" button
4. See the output!

### Your First Program

```javascript
para("Namaskaram, World!")
```

Click Run. You'll see:
```
Namaskaram, World!
```

### Basic Concepts

#### 1. Printing (Showing Text)

```javascript
para("Hello!")
para("I am learning ChettaLang")
```

#### 2. Variables (Storing Values)

```javascript
sookshikku name = "Appu"
sookshikku age = 25

para(name)
para(age)
```

#### 3. Math Operations

```javascript
sookshikku a = 10
sookshikku b = 5

para(a + b)  # Shows 15
para(a - b)  # Shows 5
para(a * b)  # Shows 50
para(a / b)  # Shows 2
```

#### 4. Getting Input from User

```javascript
sookshikku name = chodikku("What is your name?")
para("Hello, ")
para(name)
```

#### 5. Making Decisions (If-Else)

```javascript
sookshikku age = chodikku("Your age?")

aanel(age >= 18) {
    para("You can vote!")
} allengil {
    para("You cannot vote yet")
}
```

#### 6. Repeating (Loops)

```javascript
pravarthikku(sookshikku i = 1, i <= 5, i = i + 1) {
    para(i)
}
```

This prints 1, 2, 3, 4, 5

### Common Mistakes to Avoid

❌ **Wrong:**
```javascript
para "Hello"  # Missing parentheses
```

✅ **Correct:**
```javascript
para("Hello")
```

---

❌ **Wrong:**
```javascript
sookshikku name = Appu  # String needs quotes
```

✅ **Correct:**
```javascript
sookshikku name = "Appu"
```

---

❌ **Wrong:**
```javascript
aanel(x > 5)  # Missing braces
    para("Big")
```

✅ **Correct:**
```javascript
aanel(x > 5) {
    para("Big")
}
```

### Practice Exercises

#### Exercise 1: Greeting
Write a program that asks for your name and greets you.

<details>
<summary>Show Solution</summary>

```javascript
sookshikku name = chodikku("What's your name?")
para("Namaskaram, ")
para(name)
para("!")
```
</details>

#### Exercise 2: Age Calculator
Ask for birth year and calculate age.

<details>
<summary>Show Solution</summary>

```javascript
sookshikku year = chodikku("Birth year?")
sookshikku age = 2025 - year
para("You are ")
para(age)
para(" years old")
```
</details>

#### Exercise 3: Even or Odd
Check if a number is even or odd.

<details>
<summary>Show Solution</summary>

```javascript
sookshikku num = chodikku("Enter a number:")
sookshikku remainder = num - (num / 2) * 2

aanel(remainder == 0) {
    para("Even number!")
} allengil {
    para("Odd number!")
}
```
</details>

### Next Steps

1. Try all the examples in the IDE
2. Modify them to see what happens
3. Create your own programs
4. Share with friends!

### Need Help?

- Read the full [README.md](README.md)
- Check the syntax guide on the website
- Open an issue on GitHub
- Ask in the community

---

Have fun coding! പടച്ചോനേ! 💪
