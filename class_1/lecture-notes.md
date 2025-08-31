# Beginner JavaScript Course: Building a Counter Application

**Lecture Duration:** 1 Hour  
**Instructor:** GitHub Copilot  
**Date:** August 31, 2025  

## Lecture Overview
In this 1-hour session, we'll build a simple Counter Application from scratch using HTML, CSS, and JavaScript. This project introduces the fundamentals of web development and how these three technologies work together to create interactive web pages.

## Learning Objectives
By the end of this lecture, beginners will be able to:
- Understand the structure of a basic web page
- Write simple HTML markup
- Apply basic CSS styling
- Add interactivity with JavaScript
- Connect HTML, CSS, and JavaScript files

## Prerequisites
- Basic understanding of how to use a text editor (we're using VS Code)
- A web browser to test the application
- No prior programming experience required

## Lecture Timeline
- **0:00 - 0:10** Introduction and Setup
- **0:10 - 0:25** HTML Structure
- **0:25 - 0:40** CSS Styling
- **0:40 - 0:55** JavaScript Functionality
- **0:55 - 1:00** Demo and Q&A

---

## Section 1: Introduction and Setup (10 minutes)

### What is a Web Application?
A web application is a software program that runs in a web browser. It consists of three main parts:
- **HTML (HyperText Markup Language):** The structure and content
- **CSS (Cascading Style Sheets):** The visual appearance
- **JavaScript:** The behavior and interactivity

### Our Project: Counter Application
We'll create a simple app that displays a number and allows users to:
- Increase the counter (+ button)
- Decrease the counter (- button)
- Reset the counter to 0 (Reset button)

### Setting Up Your Workspace
1. Create a new folder for your project (e.g., `counter-app`)
2. Open this folder in VS Code
3. Create three files: `index.html`, `styles.css`, and `script.js`

---

## Section 2: HTML Structure (15 minutes)

HTML provides the skeleton of our web page. Let's break down the `index.html` file:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Counter Application</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <h1>Counter Application</h1>
        <div id="counter-display">0</div>
        <div class="buttons">
            <button id="decrement-btn">-</button>
            <button id="reset-btn">Reset</button>
            <button id="increment-btn">+</button>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### Key HTML Concepts:
- `<!DOCTYPE html>`: Tells the browser this is an HTML5 document
- `<html>`: Root element with language attribute
- `<head>`: Contains metadata, title, and links to CSS/JS
- `<body>`: Contains the visible content
- `<div>`: Generic container for grouping elements
- `<h1>`: Main heading
- `<button>`: Interactive button element

### IDs and Classes:
- **IDs** (like `id="counter-display"`): Unique identifiers for specific elements
- **Classes** (like `class="container"`): Reusable styles for multiple elements

**Activity (5 minutes):** Have students create the basic HTML structure and explain each tag.

---

## Section 3: CSS Styling (15 minutes)

CSS makes our HTML look good. Let's examine the `styles.css` file:

```css
body {
    font-family: Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    background-color: #f0f0f0;
}

.container {
    text-align: center;
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

h1 {
    color: #333;
}

#counter-display {
    font-size: 48px;
    margin: 20px 0;
    color: #555;
}

.buttons {
    display: flex;
    justify-content: center;
    gap: 10px;
}

button {
    padding: 10px 20px;
    font-size: 18px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s;
}

#decrement-btn {
    background-color: #ff6b6b;
    color: white;
}

#decrement-btn:hover {
    background-color: #ff5252;
}

#reset-btn {
    background-color: #4ecdc4;
    color: white;
}

#reset-btn:hover {
    background-color: #45b7aa;
}

#increment-btn {
    background-color: #45b7d1;
    color: white;
}

#increment-btn:hover {
    background-color: #3a9fbf;
}
```

### Key CSS Concepts:
- **Selectors**: How we target HTML elements (e.g., `body`, `.container`, `#counter-display`)
- **Properties**: What we change (e.g., `color`, `font-size`, `background-color`)
- **Flexbox**: Modern layout system (`display: flex`, `justify-content`, `align-items`)
- **Units**: Pixels (`px`), viewport height (`vh`), etc.
- **Colors**: Hex codes (`#f0f0f0`), named colors (`white`)
- **Pseudo-classes**: `:hover` for interactive states

**Activity (5 minutes):** Have students style the page step by step, explaining each CSS rule.

---

## Section 4: JavaScript Functionality (15 minutes)

JavaScript adds interactivity. Let's look at the `script.js` file:

```javascript
// Get references to the HTML elements
const counterDisplay = document.getElementById('counter-display');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');
const incrementBtn = document.getElementById('increment-btn');

// Initialize the counter value
let counter = 0;

// Function to update the display
function updateDisplay() {
    counterDisplay.textContent = counter;
}

// Event listener for decrement button
decrementBtn.addEventListener('click', function() {
    counter--;
    updateDisplay();
});

// Event listener for reset button
resetBtn.addEventListener('click', function() {
    counter = 0;
    updateDisplay();
});

// Event listener for increment button
incrementBtn.addEventListener('click', function() {
    counter++;
    updateDisplay();
});

// Initial display update
updateDisplay();
```

### Key JavaScript Concepts:
- **Variables**: `const` for constants, `let` for changeable values
- **DOM Manipulation**: `document.getElementById()` to access HTML elements
- **Functions**: Reusable blocks of code (`updateDisplay()`)
- **Event Listeners**: Responding to user actions (`addEventListener`)
- **Operators**: `++` (increment), `--` (decrement), `=` (assignment)

### How It Works:
1. We get references to our HTML elements
2. We create a variable to store the counter value
3. We define a function to update the display
4. We add event listeners to buttons that change the counter and update the display
5. We call `updateDisplay()` once at the start

**Activity (5 minutes):** Have students add JavaScript functionality step by step.

---

## Section 5: Demo and Q&A (5 minutes)

### Testing Your Application
1. Open `index.html` in your web browser
2. Click the buttons and watch the counter change
3. Try negative numbers, large numbers, etc.

### Common Issues and Solutions
- **Page not loading:** Check file paths and ensure all files are in the same folder
- **Styling not applying:** Verify CSS link in HTML head
- **Buttons not working:** Check JavaScript console for errors, ensure script tag is at end of body

### Further Learning
- Add more features (e.g., step size, min/max values)
- Learn about local storage to persist the counter
- Explore frameworks like React for more complex apps

### Q&A
Open floor for questions!

---

## Complete Code Files

### index.html
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Counter Application</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div class="container">
        <h1>Counter Application</h1>
        <div id="counter-display">0</div>
        <div class="buttons">
            <button id="decrement-btn">-</button>
            <button id="reset-btn">Reset</button>
            <button id="increment-btn">+</button>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### styles.css
```css
body {
    font-family: Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
    background-color: #f0f0f0;
}

.container {
    text-align: center;
    background-color: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
}

h1 {
    color: #333;
}

#counter-display {
    font-size: 48px;
    margin: 20px 0;
    color: #555;
}

.buttons {
    display: flex;
    justify-content: center;
    gap: 10px;
}

button {
    padding: 10px 20px;
    font-size: 18px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s;
}

#decrement-btn {
    background-color: #ff6b6b;
    color: white;
}

#decrement-btn:hover {
    background-color: #ff5252;
}

#reset-btn {
    background-color: #4ecdc4;
    color: white;
}

#reset-btn:hover {
    background-color: #45b7aa;
}

#increment-btn {
    background-color: #45b7d1;
    color: white;
}

#increment-btn:hover {
    background-color: #3a9fbf;
}
```

### script.js
```javascript
// Get references to the HTML elements
const counterDisplay = document.getElementById('counter-display');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');
const incrementBtn = document.getElementById('increment-btn');

// Initialize the counter value
let counter = 0;

// Function to update the display
function updateDisplay() {
    counterDisplay.textContent = counter;
}

// Event listener for decrement button
decrementBtn.addEventListener('click', function() {
    counter--;
    updateDisplay();
});

// Event listener for reset button
resetBtn.addEventListener('click', function() {
    counter = 0;
    updateDisplay();
});

// Event listener for increment button
incrementBtn.addEventListener('click', function() {
    counter++;
    updateDisplay();
});

// Initial display update
updateDisplay();
```

---

## Conclusion
Congratulations! You've built your first interactive web application. This counter app demonstrates the core concepts of web development and serves as a foundation for more complex projects.

Remember: Practice is key. Try modifying the code, adding new features, or building similar apps to reinforce your learning.

Happy coding! 🚀
