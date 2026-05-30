# Git Setup Guide

## First Time Setup

### 1. Install Git (if not installed)

**Windows:**
- Download from: https://git-scm.com/download/win
- Or use: `winget install Git.Git`

**Verify installation:**
```bash
git --version
```

### 2. Configure Git

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

### 3. Initialize Repository (if needed)

```bash
# Check if already initialized
git status

# If not initialized, run:
git init
```

## Committing Your Changes

### 1. Check Status
```bash
git status
```

### 2. Stage Files
```bash
# Stage all changes
git add .

# Or stage specific files
git add src/components/MicroservicesPanel.jsx
git add src/App.jsx
```

### 3. Commit Changes
```bash
git commit -m "feat: add microservices panel with Agent Studio integration

- Added MicroservicesPanel component with service list
- Integrated Agent Studio with canvas workflow
- Added dynamic service loading from agentchainFeatures
- Implemented create/load agent functionality
- Updated styling for new layout"
```

## Connecting to Remote Repository

### GitHub

```bash
# Add remote
git remote add origin https://github.com/username/repo-name.git

# Verify remote
git remote -v

# Push to GitHub
git push -u origin main
```

### Create GitHub Repository

1. Go to https://github.com/new
2. Enter repository name: `agentic-builder`
3. Choose public or private
4. Don't initialize with README (we already have one)
5. Click "Create repository"
6. Follow the commands shown

## Common Git Commands

```bash
# View commit history
git log --oneline

# View changes
git diff

# Undo unstaged changes
git checkout -- filename

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Create new branch
git checkout -b feature/new-feature

# Switch branches
git checkout main

# Merge branch
git merge feature/new-feature

# Pull latest changes
git pull origin main

# Push changes
git push origin main
```

## Recommended First Commit

```bash
# Stage all files
git add .

# Commit with descriptive message
git commit -m "feat: initial commit - iProcess Agentic Builder

- React + Vite setup
- Microservices panel with dynamic service loading
- Agent Studio with visual workflow canvas
- Node-based workflow builder with drag & drop
- Real-time validation and auto-layout
- Save/load workflow functionality
- Dark/light theme support"

# Push to remote (after setting up remote)
git push -u origin main
```

## .gitignore Already Configured

The following are already ignored:
- `node_modules/` - Dependencies
- `dist/` - Build output
- `.env*` - Environment variables
- `.vscode/` - Editor settings
- `*.log` - Log files

## Need Help?

- Git documentation: https://git-scm.com/doc
- GitHub guides: https://guides.github.com/
- Git cheat sheet: https://education.github.com/git-cheat-sheet-education.pdf
