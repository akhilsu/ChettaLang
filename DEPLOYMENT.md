# Deployment Guide for ChettaLang

This guide will help you deploy ChettaLang to GitHub Pages.

## Prerequisites

- A GitHub account
- Git installed on your computer
- Your ChettaLang project files

## Step-by-Step Deployment

### 1. Create a GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it `ChettaLang` (or any name you prefer)
5. Make it **Public** (required for free GitHub Pages)
6. Don't initialize with README (we already have one)
7. Click "Create repository"

### 2. Initialize Git and Push Your Code

Open your terminal in the ChettaLang folder and run:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: ChettaLang 🔥"

# Add your GitHub repository as remote
git remote add origin https://github.com/akhilsu/ChettaLang.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

### 3. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" (⚙️ icon)
3. Scroll down and click "Pages" in the left sidebar
4. Under "Source", select:
   - Branch: `main`
   - Folder: `/ (root)`
5. Click "Save"

### 4. Wait for Deployment

- GitHub will build and deploy your site
- This usually takes 1-2 minutes
- You'll see a green checkmark when it's ready
- Your site will be live at: `https://akhilsu.github.io/ChettaLang`

### 5. Update README Links

The links are already set to `akhilsu`. If you want to change them, update:
- All URLs in README.md and index.html

Commit and push the changes:

```bash
git add README.md
git commit -m "Update README with correct links"
git push
```

## Making Updates

Whenever you make changes to your code:

```bash
# Add changed files
git add .

# Commit changes
git commit -m "Description of your changes"

# Push to GitHub
git push
```

GitHub Pages will automatically rebuild your site in 1-2 minutes.

## Custom Domain (Optional)

If you have a custom domain:

1. In repository settings → Pages
2. Enter your custom domain
3. Configure your DNS settings as per GitHub's instructions

## Troubleshooting

### Site Not Loading?

- Wait 2-3 minutes after enabling Pages
- Check if the build completed (Actions tab)
- Ensure repository is Public
- Clear browser cache

### Files Not Updating?

- Wait a few minutes for GitHub to rebuild
- Do a hard refresh: Ctrl+Shift+R (Cmd+Shift+R on Mac)
- Check the Actions tab for build status

### JavaScript Not Working?

- Check browser console for errors
- Ensure all paths are relative (no absolute paths)
- Verify all files are pushed to GitHub

## Advanced: Using GitHub Actions

For more control, you can use GitHub Actions. Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy ChettaLang

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

## Success! 🎉

Your ChettaLang is now live! Share it with:

- Friends and fellow developers
- Social media (#ChettaLang)
- Developer communities
- Reddit, Hacker News, etc.

---

Need help? Open an issue on GitHub!
