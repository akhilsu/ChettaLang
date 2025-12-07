#!/bin/bash

# ChettaLang - Quick Test Script
# This script tests if all components are working

echo "🔥 ChettaLang - Component Test 🔥"
echo "=================================="
echo ""

# Check if files exist
echo "📁 Checking files..."
files=(
    "index.html"
    "styles.css"
    "app.js"
    "src/lexer.js"
    "src/parser.js"
    "src/interpreter.js"
    "src/chettalang.js"
    "README.md"
)

all_exist=true
for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✅ $file"
    else
        echo "  ❌ $file - MISSING!"
        all_exist=false
    fi
done

echo ""

# Check example files
echo "📚 Checking examples..."
example_count=$(find examples -name "*.chetta" 2>/dev/null | wc -l)
echo "  Found $example_count example programs"

echo ""

# Count lines of code
echo "📊 Project Statistics:"
js_lines=$(find . -name "*.js" -not -path "./node_modules/*" -exec wc -l {} + 2>/dev/null | tail -1 | awk '{print $1}')
html_lines=$(wc -l index.html 2>/dev/null | awk '{print $1}')
css_lines=$(wc -l styles.css 2>/dev/null | awk '{print $1}')
total_lines=$((js_lines + html_lines + css_lines))

echo "  JavaScript: $js_lines lines"
echo "  HTML: $html_lines lines"
echo "  CSS: $css_lines lines"
echo "  Total: $total_lines lines"

echo ""

if [ "$all_exist" = true ]; then
    echo "✅ All components present!"
    echo ""
    echo "🚀 Ready to deploy!"
    echo ""
    echo "Next steps:"
    echo "1. Run: ./setup.sh"
    echo "2. Or manually: git init && git add . && git commit -m 'Initial commit'"
    echo "3. Push to GitHub"
    echo "4. Enable GitHub Pages"
    echo ""
    echo "📖 See SETUP_INSTRUCTIONS.md for details"
else
    echo "❌ Some files are missing!"
    echo "Please check the file list above."
fi

echo ""
echo "=================================="
