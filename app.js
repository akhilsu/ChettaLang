import ChettaLang from './src/chettalang.js';

// Example programs
const examples = {
    hello: `# Hello World in ChettaLang!
para("Namaskaram, Lokam! 🙏")
para("Hello, World!")`,

    variables: `# Variables Example
sookshikku name = "Chetta"
sookshikku age = 25
sookshikku city = "Kerala"

para("Name: ")
para(name)
para("Age: ")
para(age)
para("City: ")
para(city)`,

    ifelse: `# If-Else Example
sookshikku score = 85

aanel(score >= 90) {
    para("Adipoli! Grade A! 🌟")
} allengil {
    aanel(score >= 75) {
        para("Nannaayi! Grade B! 👍")
    } allengil {
        para("Keep trying, Chetta! 💪")
    }
}`,

    loop: `# Loop Example - Print 1 to 10
para("Counting from 1 to 10:")

pravarthikku(sookshikku i = 1, i <= 10, i = i + 1) {
    para(i)
}

para("Done! 🎉")`,

    input: `# User Input Example
sookshikku name = chodikku("What is your name?")
para("Namaskaram, ")
para(name)
para("!")

sookshikku age = chodikku("What is your age?")
para("You are ")
para(age)
para(" years old!")`,

    calculator: `# Simple Calculator
para("ChettaLang Calculator 🧮")

sookshikku num1 = chodikku("Enter first number:")
sookshikku num2 = chodikku("Enter second number:")

para("Addition: ")
para(num1 + num2)

para("Subtraction: ")
para(num1 - num2)

para("Multiplication: ")
para(num1 * num2)

para("Division: ")
para(num1 / num2)`
};

// DOM Elements
const codeEditor = document.getElementById('codeEditor');
const runBtn = document.getElementById('runBtn');
const clearBtn = document.getElementById('clearBtn');
const clearOutputBtn = document.getElementById('clearOutputBtn');
const outputDiv = document.getElementById('output');
const exampleSelect = document.getElementById('exampleSelect');
const lineNumbers = document.getElementById('lineNumbers');

// Update line numbers
function updateLineNumbers() {
    const lines = codeEditor.value.split('\n').length;
    lineNumbers.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
}

// Output callback
function addOutput(text, isError = false) {
    const line = document.createElement('div');
    line.className = `output-line ${isError ? 'error' : ''}`;
    line.textContent = text;
    outputDiv.appendChild(line);
    outputDiv.scrollTop = outputDiv.scrollHeight;
}

// Input callback
function getInput(prompt) {
    const input = window.prompt(prompt);
    addOutput(`> ${prompt}`, false);
    addOutput(`< ${input}`, false);
    return input;
}

// Run code
function runCode() {
    outputDiv.innerHTML = '';
    const code = codeEditor.value.trim();
    
    if (!code) {
        addOutput('⚠️ Please write some code first!', true);
        return;
    }
    
    addOutput('🚀 Running ChettaLang code...', false);
    addOutput('─'.repeat(50), false);
    
    const chetta = new ChettaLang(
        (text) => addOutput(text, false),
        getInput
    );
    
    const result = chetta.run(code);
    
    if (!result.success) {
        addOutput('─'.repeat(50), false);
        addOutput('❌ Error: ' + result.error, true);
    } else {
        addOutput('─'.repeat(50), false);
        addOutput('✅ Code executed successfully!', false);
    }
}

// Load example
function loadExample(exampleName) {
    if (exampleName && examples[exampleName]) {
        codeEditor.value = examples[exampleName];
        updateLineNumbers();
    }
}

// Clear editor
function clearEditor() {
    codeEditor.value = '';
    updateLineNumbers();
}

// Clear output
function clearOutput() {
    outputDiv.innerHTML = '';
}

// Event listeners
runBtn.addEventListener('click', runCode);
clearBtn.addEventListener('click', clearEditor);
clearOutputBtn.addEventListener('click', clearOutput);
exampleSelect.addEventListener('change', (e) => {
    loadExample(e.target.value);
    e.target.value = '';
});

codeEditor.addEventListener('input', updateLineNumbers);
codeEditor.addEventListener('scroll', () => {
    lineNumbers.scrollTop = codeEditor.scrollTop;
});

// Keyboard shortcuts
codeEditor.addEventListener('keydown', (e) => {
    // Run code with Ctrl/Cmd + Enter
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runCode();
    }
    
    // Tab key support
    if (e.key === 'Tab') {
        e.preventDefault();
        const start = codeEditor.selectionStart;
        const end = codeEditor.selectionEnd;
        codeEditor.value = codeEditor.value.substring(0, start) + '    ' + codeEditor.value.substring(end);
        codeEditor.selectionStart = codeEditor.selectionEnd = start + 4;
    }
});

// Initialize
updateLineNumbers();
loadExample('hello');
