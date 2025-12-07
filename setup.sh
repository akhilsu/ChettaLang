#!/bin/bash

# ChettaLang GitHub Setup Script
# This script helps you push ChettaLang to GitHub and deploy to GitHub Pages

echo "🔥 ChettaLang GitHub Setup 🔥"
echo "=============================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git first."
    exit 1
fi

# Get GitHub username
echo "📝 Enter your GitHub username:"
read github_username

if [ -z "$github_username" ]; then
    echo "❌ Username cannot be empty!"
    exit 1
fi

# Get repository name (default: ChettaLang)
echo ""
echo "📝 Enter repository name (press Enter for 'ChettaLang'):"
read repo_name
repo_name=${repo_name:-ChettaLang}

echo ""
echo "Setting up repository: $github_username/$repo_name"
echo ""

# Update README with correct username
echo "📝 Updating README.md with your GitHub username..."
sed -i.bak "s/yourusername/$github_username/g" README.md
sed -i.bak "s/yourusername/$github_username/g" index.html
rm README.md.bak index.html.bak 2>/dev/null

# Initialize git if not already initialized
if [ ! -d .git ]; then
    echo "🔧 Initializing Git repository..."
    git init
    echo "✅ Git initialized"
else
    echo "✅ Git already initialized"
fi

# Add all files
echo "📦 Adding files to git..."
git add .

# Commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: ChettaLang 🔥 - Malayalam Programming Language"

# Rename to main branch
echo "🔧 Setting up main branch..."
git branch -M main

# Add remote
echo "🔗 Adding GitHub remote..."
git remote remove origin 2>/dev/null
git remote add origin "https://github.com/$github_username/$repo_name.git"

echo ""
echo "=============================="
echo "✅ Setup Complete!"
echo "=============================="
echo ""
echo "📋 Next Steps:"
echo ""
echo "1. Create a repository on GitHub:"
echo "   - Go to: https://github.com/new"
echo "   - Name: $repo_name"
echo "   - Make it PUBLIC"
echo "   - Don't initialize with README"
echo "   - Click 'Create repository'"
echo ""
echo "2. Push your code:"
echo "   git push -u origin main"
echo ""
echo "3. Enable GitHub Pages:"
echo "   - Go to: https://github.com/$github_username/$repo_name/settings/pages"
echo "   - Source: main branch, / (root) folder"
echo "   - Click Save"
echo ""
echo "4. Your site will be live at:"
echo "   https://$github_username.github.io/$repo_name"
echo ""
echo "=============================="
echo ""
echo "Need help? Check DEPLOYMENT.md for detailed instructions!"
echo ""
echo "പടച്ചോനേ! Let's make ChettaLang viral! 🚀"
